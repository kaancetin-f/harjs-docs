import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider label="Volume" [value]="40" [config]="config" />
      <har-slider multiple label="Range" [value]="[30, 70]" [config]="{ thumb: { tooltip: true }, locale: 'en' }" />
    </div>
  `,
})
export class SliderTooltip {
  readonly config = { thumb: { tooltip: true }, format: (value: number) => `${value}%`, locale: "en" };
}
