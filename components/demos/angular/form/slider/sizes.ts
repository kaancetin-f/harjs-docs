import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

const SIZES = ["sm", "md", "lg"] as const;

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      @for (size of sizes; track size) {
        <har-slider [label]="size" [size]="size" [value]="40" [config]="{ locale: 'en' }" />
      }
    </div>
  `,
})
export class SliderSizes {
  readonly sizes = SIZES;
}
