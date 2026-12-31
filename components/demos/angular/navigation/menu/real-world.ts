import { Component } from "@angular/core";
import { HarMenu } from "@harjs/angular-ui";

const data = [
  { key: "home", render: "Dashboard", icon: "Front" as const },
  {
    key: "workspace",
    type: "group" as const,
    render: "Workspace",
    icon: "Folder" as const,
    submenu: [
      { key: "projects", render: "Projects" },
      { key: "members", render: "Members" },
      { key: "billing", render: "Billing" },
    ],
  },
  { key: "divider-app", type: "divider" as const },
  { key: "settings", render: "Settings", icon: "Filter" as const },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";

@Component({
  imports: [HarMenu],
  template: `<div [style]="frame"><nav harMenu [data]="data"></nav></div>`,
})
export class MenuRealWorld {
  readonly data = data;
  readonly frame = FRAME;
}
