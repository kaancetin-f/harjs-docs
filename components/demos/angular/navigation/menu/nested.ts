import { Component } from "@angular/core";
import { HarMenu } from "@harjs/angular-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: "Front" as const },
  {
    key: "products",
    type: "group" as const,
    render: "Products",
    icon: "Folder" as const,
    submenu: [
      {
        key: "electronics",
        type: "group" as const,
        render: "Electronics",
        submenu: [
          { key: "phones", render: "Phones" },
          { key: "laptops", render: "Laptops" },
        ],
      },
      { key: "apparel", render: "Apparel" },
      { key: "quarterly", render: "Quarterly analytics reports" },
    ],
  },
  { key: "divider-1", type: "divider" as const },
  { key: "settings", render: "Settings", icon: "Filter" as const },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";

@Component({
  imports: [HarMenu],
  template: `<div [style]="frame"><nav harMenu [data]="data"></nav></div>`,
})
export class MenuNested {
  readonly data = data;
  readonly frame = FRAME;
}
