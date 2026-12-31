import { Component } from "@angular/core";
import { HarButton, HarFlex, HarToggleTip } from "@harjs/angular-ui";

const SIZES = ["xs", "sm", "md", "lg"] as const;

@Component({
  imports: [HarButton, HarFlex, HarToggleTip],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (size of sizes; track size) {
        <har-toggle-tip [size]="size" [content]="'This is the ' + size + ' size.'" [config]="{ locale: 'en' }">
          <button harButton [size]="size" variant="outlined" color="gray">{{ size }}</button>
        </har-toggle-tip>
      }
    </har-flex>
  `,
})
export class ToggleTipSizes {
  readonly sizes = SIZES;
}
