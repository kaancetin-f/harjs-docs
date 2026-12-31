import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-end" gap="var(--space-12)">
      @for (size of sizes; track size) {
        <button harButton [size]="size" color="primary">{{ size }}</button>
      }
    </har-flex>
  `,
})
export class ButtonSizes {
  readonly sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
}
