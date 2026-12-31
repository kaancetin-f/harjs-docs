import { Component, signal } from "@angular/core";
import { HarButton, HarDrawer, HarFlex, HarParagraph } from "@harjs/angular-ui";

const PLACEMENTS = ["right", "left"] as const;

@Component({
  imports: [HarButton, HarDrawer, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      @for (value of placements; track value) {
        <button
          harButton
          [variant]="placement() === value ? 'filled' : 'outlined'"
          color="primary"
          (click)="handleSelect(value)"
        >
          {{ value[0].toUpperCase() + value.slice(1) }}
        </button>
      }
      <har-drawer
        [(open)]="open"
        [title]="(placement() === 'left' ? 'Left' : 'Right') + ' panel'"
        size="md"
        [placement]="placement()"
      >
        <p harParagraph>The panel slides from the \`{{ placement() }}\` edge of the viewport.</p>
      </har-drawer>
    </har-flex>
  `,
})
export class DrawerPlacement {
  readonly placements = PLACEMENTS;
  readonly open = signal(false);
  readonly placement = signal<(typeof PLACEMENTS)[number]>("right");

  handleSelect(value: (typeof PLACEMENTS)[number]) {
    this.placement.set(value);
    this.open.set(true);
  }
}
