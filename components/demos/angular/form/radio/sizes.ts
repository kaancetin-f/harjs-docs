import { Component } from "@angular/core";
import { HarFlex, HarRadio } from "@harjs/angular-ui";

const sizes = ["xs", "sm", "md"] as const;

@Component({
  imports: [HarFlex, HarRadio],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (size of sizes; track size) {
        <har-radio [label]="size" [size]="size" [selected]="true" />
      }
    </har-flex>
  `,
})
export class RadioSizes {
  readonly sizes = sizes;
}
