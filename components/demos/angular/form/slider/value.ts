import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider label="Volume" [value]="40" [config]="{ showValue: true, locale: 'en' }" />
      <har-slider label="Zoom" [value]="1.5" [config]="config" />
    </div>
  `,
})
export class SliderValue {
  readonly config = {
    min: 0.5,
    max: 3,
    step: 0.1,
    showValue: true,
    format: (value: number) => `${value.toFixed(1)}×`,
    locale: "en",
  };
}
