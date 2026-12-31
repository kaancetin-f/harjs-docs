import { Component, signal } from "@angular/core";
import { HarButton, HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const regions: Item[] = [
  {
    id: "istanbul",
    title: "İstanbul",
    subitems: [
      { id: "kadikoy", title: "Kadıköy" },
      { id: "besiktas", title: "Beşiktaş" },
    ],
  },
  {
    id: "ankara",
    title: "Ankara",
    subitems: [
      { id: "cankaya", title: "Çankaya" },
      { id: "kecioren", title: "Keçiören" },
    ],
  },
];

@Component({
  imports: [HarButton, HarTreeView],
  template: `
    <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
      <button harButton variant="outlined" color="gray" size="sm" (click)="handleShow()">Go to Çankaya</button>
      <ng-template #renderItem let-item>{{ item.title }}</ng-template>
      <har-tree-view
        [(value)]="value"
        [(expanded)]="expanded"
        [data]="regions"
        [itemKey]="itemKey"
        [config]="{ locale: 'en' }"
        [renderItem]="renderItem"
      />
      <div>Selected: {{ value() ?? "none" }}</div>
    </div>
  `,
})
export class TreeViewControlled {
  readonly regions = regions;
  readonly expanded = signal<(string | number)[]>([]);
  readonly value = signal<string | number | null>(null);
  readonly itemKey = (item: Item) => item.id;

  handleShow() {
    this.expanded.set(["ankara"]);
    this.value.set("cankaya");
  }
}
