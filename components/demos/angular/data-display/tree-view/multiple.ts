import { Component, signal } from "@angular/core";
import { HarAvatar, HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const teams: Item[] = [
  {
    id: "mobile",
    title: "Mobile team",
    subitems: [
      { id: "elif", title: "Elif Demir" },
      { id: "mert", title: "Mert Arslan" },
      { id: "deniz", title: "Deniz Kaya" },
    ],
  },
  {
    id: "support",
    title: "Support team",
    subitems: [
      { id: "ada", title: "Ada Yıldız" },
      { id: "can", title: "Can Aydın" },
    ],
  },
];

@Component({
  imports: [HarAvatar, HarTreeView],
  template: `
    <ng-template #renderItem let-item let-group="group">
      @if (!group) {
        <har-avatar size="sm" [name]="item.title" aria-hidden="true" />
      }
      {{ item.title }}
    </ng-template>
    <har-tree-view
      [(value)]="value"
      multiple
      size="lg"
      [data]="teams"
      [itemKey]="itemKey"
      defaultExpanded
      [config]="{ title: 'Invite to meeting (' + value().length + ')', locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewMultiple {
  readonly teams = teams;
  readonly value = signal<(string | number)[]>(["elif", "deniz"]);
  readonly itemKey = (item: Item) => item.id;
}
