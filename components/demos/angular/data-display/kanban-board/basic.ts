import { Component } from "@angular/core";
import { HarCard, HarChip, HarDivider, HarFlex, HarKanbanBoard, HarParagraph, HarTitle } from "@harjs/angular-ui";
import type { KanbanBoardColumnProps } from "@harjs/angular-ui/types";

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

const columns: KanbanBoardColumnProps<Task, { status: string }>[] = [
  {
    key: "todo",
    title: "To do",
    description: "Ready to pick up",
    titleColor: "#3b82f6",
    items: [
      {
        id: "1",
        title: "Collect requirements",
        hint: "Intake, scope, and success metrics",
        tag: "Research",
        tagColor: "blue",
        due: "Apr 16",
        assignee: ada,
      },
      {
        id: "2",
        title: "Draft the API",
        hint: "Contracts, types, and error map",
        tag: "Backend",
        tagColor: "gray",
        due: "Apr 18",
        assignee: alan,
      },
    ],
    columnProperties: { status: "todo" },
  },
  {
    key: "doing",
    title: "In progress",
    description: "Actively moving",
    titleColor: "#f59e0b",
    items: [
      {
        id: "3",
        title: "Build the upload UI",
        hint: "Dropzone, progress, and file list",
        tag: "Design",
        tagColor: "orange",
        due: "Today",
        assignee: grace,
      },
      {
        id: "5",
        title: "Wire filter query",
        hint: "Select, date, and keyword params",
        tag: "Backend",
        tagColor: "gray",
        due: "Apr 19",
        assignee: ada,
      },
    ],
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
    items: [
      {
        id: "4",
        title: "Write the docs outline",
        hint: "Pages, examples, and props table",
        tag: "Docs",
        tagColor: "green",
        due: "Apr 12",
        assignee: alan,
      },
      {
        id: "6",
        title: "Audit the color tokens",
        hint: "Surface, border, and accent contrast",
        tag: "Design",
        tagColor: "teal",
        due: "Apr 11",
        assignee: grace,
      },
    ],
    columnProperties: { status: "done" },
  },
];

@Component({
  imports: [HarCard, HarChip, HarDivider, HarFlex, HarKanbanBoard, HarParagraph, HarTitle],
  template: `
    <har-flex flexDirection="column" width="100%" height="34rem">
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
      <har-kanban-board [trackBy]="trackBy" [columns]="columns" [config]="{ locale: 'en' }" [renderItem]="renderItem" />
    </har-flex>
  `,
})
export class KanbanBoardBasic {
  readonly columns = columns;
  readonly trackBy = (item: Task) => item.id;
}
