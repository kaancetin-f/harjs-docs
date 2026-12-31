import { Component, signal } from "@angular/core";
import { HarChip, HarTreeView } from "@harjs/angular-ui";

type Permission = { id: string; title: string; required?: boolean; subitems?: Permission[] };

const permissions: Permission[] = [
  {
    id: "orders",
    title: "Orders",
    subitems: [
      { id: "orders.view", title: "View orders", required: true },
      { id: "orders.edit", title: "Edit orders" },
      { id: "orders.refund", title: "Refund payments" },
    ],
  },
  {
    id: "reports",
    title: "Reports",
    subitems: [
      { id: "reports.view", title: "View reports" },
      { id: "reports.export", title: "Export reports" },
    ],
  },
  { id: "users", title: "Manage users" },
];

@Component({
  imports: [HarChip, HarTreeView],
  template: `
    <ng-template #renderItem let-item let-group="group" let-selectedCount="selectedCount" let-totalCount="totalCount">
      <span style="flex: 1">{{ item.title }}</span>
      @if (item.required) {
        <har-chip size="xs" color="gray" text="Required" />
      }
      @if (group) {
        <har-chip size="xs" color="gray" [text]="selectedCount + '/' + totalCount" />
      }
    </ng-template>
    <har-tree-view
      [(value)]="value"
      multiple
      [data]="permissions"
      [itemKey]="itemKey"
      [itemDisabled]="itemDisabled"
      defaultExpanded
      [config]="{ checkbox: true, search: true, expandAll: true, title: 'Role permissions', locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewCheckbox {
  readonly permissions = permissions;
  readonly value = signal<(string | number)[]>(["orders.view", "reports.view"]);
  readonly itemKey = (item: Permission) => item.id;
  readonly itemDisabled = (item: Permission) => Boolean(item.required);
}
