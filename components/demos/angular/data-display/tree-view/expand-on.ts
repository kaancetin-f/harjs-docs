import { Component, signal } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";
import type { ITreeViewSelection } from "@harjs/angular-ui/types";

type Item = { id: string; title: string; subitems?: Item[] };

const categories: Item[] = [
  {
    id: "electronics",
    title: "Electronics",
    subitems: [
      { id: "phones", title: "Phones" },
      { id: "laptops", title: "Laptops" },
    ],
  },
  {
    id: "home",
    title: "Home & living",
    subitems: [
      { id: "kitchen", title: "Kitchen" },
      { id: "lighting", title: "Lighting" },
    ],
  },
];

@Component({
  imports: [HarTreeView],
  template: `
    <div style="display: flex; flex-direction: column; gap: 16px; width: 100%">
      <ng-template #renderItem let-item>{{ item.title }}</ng-template>
      <har-tree-view
        (selectionChange)="handleChange($event)"
        [data]="categories"
        [itemKey]="itemKey"
        value="electronics"
        [config]="{ title: 'Categories', expandOn: 'icon', locale: 'en' }"
        [renderItem]="renderItem"
      />
      <div>Showing products in {{ category() }}</div>
    </div>
  `,
})
export class TreeViewExpandOn {
  readonly categories = categories;
  readonly category = signal("Electronics");
  readonly itemKey = (item: Item) => item.id;

  handleChange({ items }: ITreeViewSelection<Item>) {
    this.category.set(items[0].title);
  }
}
