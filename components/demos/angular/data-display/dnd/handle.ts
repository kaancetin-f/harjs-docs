import { Component, signal } from "@angular/core";
import { HarDnD } from "@harjs/angular-ui";

type Step = { id: string; title: string; hint: string };

@Component({
  imports: [HarDnD],
  template: `
    <ng-template #renderItem let-item>
      <span style="display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 0.4rem 0.1rem">
        <span style="font-size: 0.875rem; font-weight: 600; color: var(--color-text-primary)">{{ item.title }}</span>
        <span style="font-size: 0.75rem; color: var(--color-text-secondary)">{{ item.hint }}</span>
      </span>
    </ng-template>
    <har-dnd [(data)]="items" [itemKey]="itemKey" [config]="{ handle: false }" [renderItem]="renderItem" />
  `,
})
export class DndHandle {
  readonly items = signal<Step[]>([
    { id: "collect", title: "Collect requirements", hint: "Intake and scope" },
    { id: "draft", title: "Draft the API", hint: "Contracts and types" },
    { id: "review", title: "Review the design", hint: "Copy and layout" },
    { id: "ship", title: "Ship the release", hint: "Notes and rollout" },
  ]);
  readonly itemKey = (item: Step) => item.id;
}
