import { Component, signal } from "@angular/core";
import { HarButton, HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const removeFrom = (items: Item[], id: string): Item[] =>
  items
    .filter((item) => item.id !== id)
    .map((item) => (item.subitems ? { ...item, subitems: removeFrom(item.subitems, id) } : item));

@Component({
  imports: [HarButton, HarTreeView],
  template: `
    <ng-template #renderItem let-item let-group="group">
      <span style="flex: 1">{{ item.title }}</span>
      @if (group) {
        <button
          harButton
          variant="borderless"
          color="gray"
          size="xs"
          shape="square"
          [icon]="{ element: 'Add' }"
          [attr.aria-label]="'Add a task to ' + item.title"
          (click)="handleAdd(item.id)"
        ></button>
      }
      <button
        harButton
        variant="borderless"
        color="red"
        size="xs"
        shape="square"
        [icon]="{ element: 'Trash' }"
        [attr.aria-label]="'Delete ' + item.title"
        (click)="plan.set(removeFrom(plan(), item.id))"
      ></button>
    </ng-template>
    <har-tree-view
      [(expanded)]="expanded"
      [data]="plan()"
      [itemKey]="itemKey"
      [config]="{ title: 'Plan', texts: { groupEmpty: 'No tasks yet.' }, locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewMutation {
  readonly plan = signal<Item[]>([
    {
      id: "launch",
      title: "Launch day",
      subitems: [
        { id: "press", title: "Write the press release" },
        { id: "demo", title: "Record a demo" },
      ],
    },
    { id: "party", title: "Team party", subitems: [{ id: "venue", title: "Book a venue" }] },
  ]);
  readonly removeFrom = removeFrom;
  readonly expanded = signal<(string | number)[]>(["launch"]);
  private count = 0;
  readonly itemKey = (item: Item) => item.id;

  handleAdd(id: string) {
    this.count += 1;
    const task = { id: `task-${this.count}`, title: `New task ${this.count}` };

    this.plan.set(
      this.plan().map((item) => (item.id === id ? { ...item, subitems: [...(item.subitems ?? []), task] } : item)),
    );
    this.expanded.set([...new Set([...this.expanded(), id])]);
  }
}
