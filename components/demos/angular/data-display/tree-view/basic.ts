import { Component } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const departments: Item[] = [
  {
    id: "engineering",
    title: "Engineering",
    subitems: [
      { id: "frontend", title: "Frontend" },
      { id: "backend", title: "Backend" },
      {
        id: "platform",
        title: "Platform",
        subitems: [
          { id: "security", title: "Security" },
          { id: "infrastructure", title: "Infrastructure" },
        ],
      },
    ],
  },
  {
    id: "design",
    title: "Design",
    subitems: [
      { id: "product-design", title: "Product design" },
      { id: "research", title: "Research" },
    ],
  },
  { id: "finance", title: "Finance" },
  { id: "people", title: "People" },
];

@Component({
  imports: [HarTreeView],
  template: `
    <ng-template #renderItem let-item>{{ item.title }}</ng-template>
    <har-tree-view
      [data]="departments"
      [itemKey]="itemKey"
      [defaultExpanded]="['engineering']"
      value="frontend"
      [config]="{ title: 'Departments', locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewBasic {
  readonly departments = departments;
  readonly itemKey = (item: Item) => item.id;
}
