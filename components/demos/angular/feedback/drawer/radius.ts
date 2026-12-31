import { Component, signal } from "@angular/core";
import { HarButton, HarDrawer, HarFlex, HarParagraph } from "@harjs/angular-ui";

const RADII = ["0", "8", "16", "40"] as const;

@Component({
  imports: [HarButton, HarDrawer, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      @for (value of radii; track value) {
        <button
          harButton
          [variant]="radius() === value ? 'filled' : 'outlined'"
          color="primary"
          (click)="handleSelect(value)"
        >
          {{ value }}
        </button>
      }
      <har-drawer [(open)]="open" [title]="'Radius ' + radius()" size="md" [border]="{ radius: radius() }">
        <p harParagraph>Radius applies to the leading corners of the panel.</p>
      </har-drawer>
    </har-flex>
  `,
})
export class DrawerRadius {
  readonly radii = RADII;
  readonly open = signal(false);
  readonly radius = signal<(typeof RADII)[number]>("8");

  handleSelect(value: (typeof RADII)[number]) {
    this.radius.set(value);
    this.open.set(true);
  }
}
