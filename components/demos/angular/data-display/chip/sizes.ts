import { Component } from "@angular/core";
import { HarChip, HarFlex } from "@harjs/angular-ui";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

@Component({
  imports: [HarChip, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (size of sizes; track size) {
        <har-chip [text]="size" color="blue" [size]="size" />
      }
    </har-flex>
  `,
})
export class ChipSizes {
  readonly sizes = sizes;
}
