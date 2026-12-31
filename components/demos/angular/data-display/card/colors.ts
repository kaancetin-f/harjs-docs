import { Component } from "@angular/core";
import { HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

const colors = ["blue", "green", "orange", "red", "purple", "teal"] as const;

@Component({
  imports: [HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
      @for (color of colors; track color) {
        <div style="flex: 1 1 14rem; min-width: 0">
          <har-card [title]="color" [color]="color" variant="surface">
            <har-flex flexDirection="column" gap="var(--space-12)">
              <p harParagraph>Accent the border and fill without recoloring the body copy.</p>
              <har-chip text="Accent" [color]="color" variant="surface" size="sm" />
            </har-flex>
          </har-card>
        </div>
      }
    </har-flex>
  `,
})
export class CardColors {
  readonly colors = colors;
}
