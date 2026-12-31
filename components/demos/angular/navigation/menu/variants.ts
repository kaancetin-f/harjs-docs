import { Component } from "@angular/core";
import { HarFlex, HarMenu } from "@harjs/angular-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: "Front" as const },
  { key: "products", render: "Products", icon: "Document" as const },
  { key: "settings", render: "Settings", icon: "Filter" as const },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";

@Component({
  imports: [HarFlex, HarMenu],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)">
      <div [style]="frame"><nav harMenu [data]="data" variant="vertical"></nav></div>
      <div [style]="frame" [style.width]="'100%'"><nav harMenu [data]="data" variant="horizontal"></nav></div>
    </har-flex>
  `,
})
export class MenuVariants {
  readonly data = data;
  readonly frame = FRAME;
}
