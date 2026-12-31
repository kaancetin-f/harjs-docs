import { Component } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const customers: Item[] = [
  { id: "acme", title: "Acme Ltd." },
  { id: "globex", title: "Globex" },
  { id: "initech", title: "Initech (fails the first time)" },
];

let failed = false;

const loadOrders = async (customer: Item): Promise<Item[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (customer.id === "initech" && !failed) {
    failed = true;
    throw new Error("Network error");
  }

  return [1, 2, 3].map((order) => ({ id: `${customer.id}-${order}`, title: `Order #${order}` }));
};

@Component({
  imports: [HarTreeView],
  template: `
    <ng-template #renderItem let-item>{{ item.title }}</ng-template>
    <har-tree-view
      [data]="customers"
      [itemKey]="itemKey"
      [itemLazy]="itemLazy"
      [loadItems]="loadOrders"
      [config]="{ title: 'Customers', texts: { loadError: 'Orders could not be loaded.' }, locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewAsync {
  readonly customers = customers;
  readonly loadOrders = loadOrders;
  readonly itemKey = (item: Item) => item.id;
  readonly itemLazy = (item: Item) => !item.title.startsWith("Order");
}
