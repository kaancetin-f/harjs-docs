import { Component } from "@angular/core";
import { HarChip, HarFlex } from "@harjs/angular-ui";

const colors = ["gray", "white", "red", "orange", "yellow", "green", "teal", "blue", "cyan", "purple", "pink"] as const;

const variants = ["filled", "surface", "outlined"] as const;

@Component({
  imports: [HarChip, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      @for (color of colors; track color) {
        <div class="preview-color-row">
          <span class="preview-color-label">{{ color }}</span>
          <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
            @for (variant of variants; track variant) {
              <har-chip [text]="variant" [color]="color" [variant]="variant" />
            }
          </har-flex>
        </div>
      }
    </har-flex>
  `,
})
export class ChipColors {
  readonly colors = colors;
  readonly variants = variants;
}
