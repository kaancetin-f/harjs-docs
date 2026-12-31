import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

const COLORS = ["primary", "gray", "red", "orange", "green", "teal", "blue", "purple", "pink"] as const;

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      @for (color of colors; track color) {
        <har-slider [label]="color" [color]="color" [value]="40" [config]="{ locale: 'en' }" />
      }
    </div>
  `,
})
export class SliderColors {
  readonly colors = COLORS;
}
