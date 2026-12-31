import { Component } from "@angular/core";
import { HarCheckbox, HarFlex } from "@harjs/angular-ui";

const sizes = ["xs", "sm", "md"] as const;

@Component({
  imports: [HarCheckbox, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (size of sizes; track size) {
        <har-checkbox [label]="size" [size]="size" [checked]="true" />
      }
    </har-flex>
  `,
})
export class CheckboxSizes {
  readonly sizes = sizes;
}
