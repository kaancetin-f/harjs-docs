import { Component } from "@angular/core";
import { HarButton, HarFlex, HarToggleTip } from "@harjs/angular-ui";

const GAPS = [0, 8, 24];

@Component({
  imports: [HarButton, HarFlex, HarToggleTip],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (gap of gaps; track gap) {
        <har-toggle-tip [content]="gap + 'px away from the button.'" [config]="{ gap, locale: 'en' }">
          <button harButton variant="outlined" color="gray">{{ gap + "px" }}</button>
        </har-toggle-tip>
      }
    </har-flex>
  `,
})
export class ToggleTipGap {
  readonly gaps = GAPS;
}
