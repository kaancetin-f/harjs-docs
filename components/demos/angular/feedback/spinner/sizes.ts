import { Component } from "@angular/core";
import { HarFlex, HarSpinner } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSpinner],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (size of sizes; track size) {
        <har-spinner [size]="size" />
      }
    </har-flex>
  `,
})
export class SpinnerSizes {
  readonly sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
}
