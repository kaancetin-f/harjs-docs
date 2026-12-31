import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider label="Step 10" [value]="50" [config]="{ step: 10, showValue: true, locale: 'en' }" />
      <har-slider
        label="Step 0.01"
        [value]="0.25"
        [config]="{ max: 1, step: 0.01, largeStep: 0.1, showValue: true, locale: 'en' }"
      />
    </div>
  `,
})
export class SliderSteps {}
