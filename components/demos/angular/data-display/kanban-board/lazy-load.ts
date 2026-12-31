import { Component, signal } from "@angular/core";
import { HarCard, HarChip, HarDivider, HarFlex, HarKanbanBoard, HarParagraph, HarTitle } from "@harjs/angular-ui";
import type { IKanbanBoardRequest, KanbanBoardColumnProps } from "@harjs/angular-ui/types";

type TagColor = "blue" | "orange" | "green" | "purple" | "teal" | "gray";

type Task = {
  id: string;
  title: string;
  hint: string;
  tag: string;
  tagColor: TagColor;
  due: string;
  assignee: { initials: string; name: string; bg: string; fg: string };
};

const ada = {
  initials: "AL",
  name: "Ada Lovelace",
  bg: "light-dark(var(--blue-100), var(--blue-900))",
  fg: "light-dark(var(--blue-700), var(--blue-300))",
};

const grace = {
  initials: "GH",
  name: "Grace Hopper",
  bg: "light-dark(var(--purple-100), var(--purple-900))",
  fg: "light-dark(var(--purple-700), var(--purple-300))",
};

const alan = {
  initials: "AT",
  name: "Alan Turing",
  bg: "light-dark(var(--teal-100), var(--teal-900))",
  fg: "light-dark(var(--teal-700), var(--teal-300))",
};

const work: [string, string, TagColor, string][] = [
  ["Collect requirements", "Intake, scope, and success metrics", "blue", "Research"],
  ["Draft the API", "Contracts, types, and error map", "gray", "Backend"],
  ["Build the upload UI", "Dropzone, progress, and file list", "orange", "Design"],
  ["Wire filter query", "Select, date, and keyword params", "gray", "Backend"],
  ["Write the docs outline", "Pages, examples, and props table", "green", "Docs"],
  ["Audit the color tokens", "Surface, border, and accent contrast", "teal", "Design"],
  ["Review the motion spec", "Drag preview and drop indicator", "purple", "Design"],
  ["Ship the empty state", "Placeholder copy and illustration", "green", "Docs"],
  ["Map the error codes", "Client, timeout, and retry paths", "gray", "Backend"],
  ["Sketch the board shell", "Columns, nav, and safe area", "orange", "Design"],
  ["Tune the card density", "Title, hint, tag, and assignee", "teal", "Design"],
  ["Close the a11y gaps", "Live region and keyboard filters", "blue", "Research"],
];

const people = [ada, grace, alan];

function makeTasks(column: string): Task[] {
  return work.map(([title, hint, tagColor, tag], index) => ({
    id: `${column}-${index + 1}`,
    title,
    hint,
    tag,
    tagColor,
    due: `Apr ${10 + (index % 18)}`,
    assignee: people[index % people.length],
  }));
}

const catalog: Record<string, Task[]> = {
  todo: makeTasks("todo"),
  doing: makeTasks("doing"),
  review: makeTasks("review"),
  done: makeTasks("done"),
};

@Component({
  imports: [HarCard, HarChip, HarDivider, HarFlex, HarKanbanBoard, HarParagraph, HarTitle],
  template: `
    <har-flex flexDirection="column" width="100%" height="28rem">
      <ng-template #renderItem let-item>
        <har-card [border]="{ radius: '8' }">
          <har-flex flexDirection="column" gap="var(--space-12)">
            <har-flex flexDirection="column" gap="var(--space-4)">
              <h1
                harTitle
                size="md"
                fontWeight="600"
                style="margin: 0; font-size: 0.875rem; letter-spacing: -0.02em; line-height: 1.35"
              >
                {{ item.title }}
              </h1>
              <p harParagraph size="xs" color="gray-500">{{ item.hint }}</p>
            </har-flex>
            <har-divider [config]="{ margin: '0' }" />
            <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-8)">
              <har-chip [text]="item.tag" [color]="item.tagColor" variant="surface" size="sm" />
              <har-flex alignItems="center" gap="var(--space-8)">
                <p harParagraph size="xs" color="gray-500">{{ item.due }}</p>
                <span
                  [title]="item.assignee.name"
                  style="
                    display: inline-flex;
                    flex-shrink: 0;
                    align-items: center;
                    justify-content: center;
                    width: 1.5rem;
                    height: 1.5rem;
                    border-radius: 999px;
                    font-size: 0.625rem;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                  "
                  [style]="{ background: item.assignee.bg, color: item.assignee.fg }"
                >
                  {{ item.assignee.initials }}
                </span>
              </har-flex>
            </har-flex>
          </har-flex>
        </har-card>
      </ng-template>
      <har-kanban-board
        [trackBy]="trackBy"
        [columns]="columns()"
        [loading]="loading()"
        [config]="{ locale: 'en', perPage: 4 }"
        (lazyLoad)="handleLazyLoad($event)"
        [renderItem]="renderItem"
      />
    </har-flex>
  `,
})
export class KanbanBoardLazyLoad {
  readonly columns = signal<KanbanBoardColumnProps<Task, { status: string }>[]>([
    {
      key: "todo",
      title: "To do",
      description: "Ready to pick up",
      titleColor: "#3b82f6",
      items: [],
      columnProperties: { status: "todo" },
    },
    {
      key: "doing",
      title: "In progress",
      description: "Actively moving",
      titleColor: "#f59e0b",
      items: [],
      columnProperties: { status: "doing" },
    },
    {
      key: "review",
      title: "Review",
      description: "Waiting on feedback",
      titleColor: "#a855f7",
      items: [],
      columnProperties: { status: "review" },
    },
    {
      key: "done",
      title: "Done",
      description: "Shipped this week",
      titleColor: "#22c55e",
      items: [],
      columnProperties: { status: "done" },
    },
  ]);
  readonly loading = signal(true);
  private request = 0;
  readonly trackBy = (item: Task) => item.id;

  handleLazyLoad({ perPage, currentPage }: IKanbanBoardRequest) {
    const start = (currentPage - 1) * perPage;
    if (!Object.values(catalog).some((items) => start < items.length)) return;

    const id = ++this.request;
    this.loading.set(true);

    setTimeout(() => {
      if (id !== this.request) return;

      this.columns.set(
        this.columns().map((column) => {
          const page = catalog[column.key].slice(start, start + perPage);
          return { ...column, items: currentPage === 1 ? page : [...column.items, ...page] };
        }),
      );
      this.loading.set(false);
    }, 450);
  }
}
