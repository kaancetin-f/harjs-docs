import { Component } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const SIZES = ["xs", "sm", "md", "lg"] as const;

const menu: Item[] = [
  {
    id: "hot",
    title: "Hot drinks",
    subitems: [
      { id: "espresso", title: "Espresso" },
      { id: "tea", title: "Black tea" },
    ],
  },
  { id: "cold", title: "Cold drinks", subitems: [{ id: "lemonade", title: "Lemonade" }] },
  { id: "desserts", title: "Desserts" },
];

@Component({
  imports: [HarTreeView],
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
      @for (size of sizes; track size) {
        <ng-template #renderItem let-item>{{ item.title }}</ng-template>
        <har-tree-view
          [size]="size"
          [data]="menu"
          [itemKey]="itemKey"
          [defaultExpanded]="['hot']"
          [config]="{ title: size, locale: 'en' }"
          [renderItem]="renderItem"
        />
      }
    </div>
  `,
})
export class TreeViewSizes {
  readonly sizes = SIZES;
  readonly menu = menu;
  readonly itemKey = (item: Item) => item.id;
}
