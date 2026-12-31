import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

const ORIGINS = ["start", "center", "end"] as const;

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      @for (origin of origins; track origin) {
        <har-slider
          [label]="origin"
          [value]="20"
          [config]="{ min: -50, max: 50, origin, showValue: true, locale: 'en' }"
        />
      }
    </div>
  `,
})
export class SliderOrigin {
  readonly origins = ORIGINS;
}
