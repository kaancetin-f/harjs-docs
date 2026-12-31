import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

const LEVELS = ["Low", "Medium", "High"];

@Component({
  imports: [HarSlider],
  template: `
    <div style="width: 100%; max-width: 400px"><har-slider label="Quality" [value]="1" [config]="config" /></div>
  `,
})
export class SliderMarkLabels {
  readonly levels = LEVELS;
  readonly config = {
    max: LEVELS.length - 1,
    marks: LEVELS.map((level, value) => ({ value, label: level })),
    format: (value: number) => LEVELS[value],
    showValue: true,
    locale: "en",
  };
}
