import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="width: 100%; max-width: 400px">
      <har-slider multiple label="Price" [value]="[200, 600]" [config]="config" />
    </div>
  `,
})
export class SliderRange {
  readonly config = { max: 1000, step: 10, showValue: true, format: (value: number) => `$${value}`, locale: "en" };
}
