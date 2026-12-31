import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

const VARIANTS = ["outlined", "filled"] as const;

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      @for (variant of variants; track variant) {
        <har-slider [label]="variant" [variant]="variant" [value]="40" [config]="{ locale: 'en' }" />
      }
    </div>
  `,
})
export class SliderVariants {
  readonly variants = VARIANTS;
}
