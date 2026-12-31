import { Component } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const COLORS = ["primary", "gray", "red", "green", "blue", "purple"] as const;

const seasons: Item[] = [
  { id: "spring", title: "Spring", subitems: [{ id: "april", title: "April" }] },
  { id: "summer", title: "Summer", subitems: [{ id: "july", title: "July" }] },
  { id: "all-year", title: "All year" },
];

@Component({
  imports: [HarTreeView],
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
      @for (color of colors; track color) {
        <ng-template #renderItem let-item>{{ item.title }}</ng-template>
        <har-tree-view
          [color]="color"
          size="sm"
          [data]="seasons"
          [itemKey]="itemKey"
          value="summer"
          [config]="{ title: color, locale: 'en' }"
          [renderItem]="renderItem"
        />
      }
    </div>
  `,
})
export class TreeViewColors {
  readonly colors = COLORS;
  readonly seasons = seasons;
  readonly itemKey = (item: Item) => item.id;
}
