import { afterNextRender, Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarMenu, HarParagraph } from "@harjs/angular-ui";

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
  imports: [HarButton, HarFlex, HarMenu, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <har-flex gap="var(--space-8)">
        <button harButton variant="outlined" color="gray" size="sm" (click)="applyLock(true)">Lock</button>
        <button harButton variant="outlined" color="gray" size="sm" (click)="applyLock(false)">Unlock</button>
      </har-flex>
      <div [style]="frame" [style.width]="locked() ? '16.5rem' : '3.75rem'"><nav harMenu [data]="data"></nav></div>
      <p harParagraph size="sm" color="gray-600">
        Locked shows labels and submenus. Unlocked keeps a compact icon rail — the same contract Layout.Sider uses.
      </p>
    </har-flex>
  `,
})
export class MenuLocked {
  readonly data = data;
  readonly frame = FRAME;
  readonly locked = signal(true);

  constructor() {
    afterNextRender(() => this.applyLock(true));
  }

  applyLock(next: boolean) {
    this.locked.set(next);
    sessionStorage.setItem("is-menu-locked", String(next));
    window.dispatchEvent(new Event("menuLock"));
  }
}
