import { Component } from "@angular/core";
import { HarChip, HarFlex } from "@harjs/angular-ui";

const radii = ["0", "2", "4", "6", "8", "12", "16", "20", "40", "full"] as const;

const portrait = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80";

@Component({
  imports: [HarChip, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
        @for (radius of radii; track radius) {
          <har-chip [text]="radius" color="blue" variant="filled" [border]="{ radius }" />
        }
      </har-flex>
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
        @for (radius of radii; track radius) {
          <har-chip
            [text]="radius"
            color="blue"
            variant="surface"
            [border]="{ radius }"
            [image]="{ src: portrait, alt: 'Portrait' }"
          />
        }
      </har-flex>
    </har-flex>
  `,
})
export class ChipRadius {
  readonly radii = radii;
  readonly portrait = portrait;
}
