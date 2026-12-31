import { Component, signal } from "@angular/core";
import { HarDnD, HarFlex } from "@harjs/angular-ui";

type Step = { id: string; title: string; hint: string };

const steps: Step[] = [
  { id: "collect", title: "Collect requirements", hint: "Intake and scope" },
  { id: "draft", title: "Draft the API", hint: "Contracts and types" },
  { id: "review", title: "Review the design", hint: "Copy and layout" },
];

@Component({
  imports: [HarDnD, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-20)" width="100%">
      @for (queue of queues; track queue.color) {
        <ng-template #renderItem let-item>
          <span style="display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 0.4rem 0.1rem">
            <span style="font-size: 0.875rem; font-weight: 600; color: var(--color-text-primary)">
              {{ item.title }}
            </span>
            <span style="font-size: 0.75rem; color: var(--color-text-secondary)">{{ item.hint }}</span>
          </span>
        </ng-template>
        <har-dnd
          [(data)]="queue.items"
          [itemKey]="itemKey"
          [config]="{ color: queue.color }"
          [renderItem]="renderItem"
        />
      }
    </har-flex>
  `,
})
export class DndColors {
  readonly queues = [
    { color: "blue" as const, items: signal([...steps]) },
    { color: "teal" as const, items: signal([...steps]) },
    { color: "orange" as const, items: signal([...steps]) },
  ];
  readonly itemKey = (item: Step) => item.id;
}
