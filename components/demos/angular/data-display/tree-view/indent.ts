import { Component } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const LAYOUTS = [
  { title: "guide: false", guide: false },
  { title: "indent: false", indent: false },
];

const chapters: Item[] = [
  {
    id: "1",
    title: "1. Getting ready",
    subitems: [
      { id: "1.1", title: "1.1 Tools" },
      { id: "1.2", title: "1.2 Ingredients", subitems: [{ id: "1.2.1", title: "1.2.1 Choosing flour" }] },
    ],
  },
  { id: "2", title: "2. Baking bread", subitems: [{ id: "2.1", title: "2.1 Kneading" }] },
];

@Component({
  imports: [HarTreeView],
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
      @for (layout of layouts; track layout.title) {
        <ng-template #renderItem let-item>{{ item.title }}</ng-template>
        <har-tree-view
          [data]="chapters"
          [itemKey]="itemKey"
          defaultExpanded
          [config]="{ ...layout, animation: false, locale: 'en' }"
          [renderItem]="renderItem"
        />
      }
    </div>
  `,
})
export class TreeViewIndent {
  readonly layouts = LAYOUTS;
  readonly chapters = chapters;
  readonly itemKey = (item: Item) => item.id;
}
