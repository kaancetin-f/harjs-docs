import { afterNextRender, Component } from "@angular/core";
import { HarMenu } from "@harjs/angular-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: "Front" as const },
  { key: "products", render: "Products", icon: "Document" as const },
  { key: "settings", render: "Settings", icon: "Filter" as const },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";

@Component({
  imports: [HarMenu],
  template: `<div [style]="frame"><nav harMenu [data]="data"></nav></div>`,
})
export class MenuSelected {
  readonly data = data;
  readonly frame = FRAME;

  constructor() {
    afterNextRender(() => {
      sessionStorage.setItem("selected-menu-item", "products");
      window.dispatchEvent(new Event("selectedMenuItem"));
    });
  }
}
