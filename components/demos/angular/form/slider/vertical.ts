import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 48px">
      <har-slider orientation="vertical" aria-label="Volume" [value]="40" [config]="{ locale: 'en' }" />
      <har-slider
        orientation="vertical"
        multiple
        label="Range"
        [value]="[20, 70]"
        [config]="{ showValue: true, locale: 'en' }"
      />
      <har-slider
        orientation="vertical"
        aria-label="Fuel"
        [value]="50"
        [config]="{
          marks: [
            { value: 0, label: '0%' },
            { value: 50, label: '50%' },
            { value: 100, label: '100%' },
          ],
          locale: 'en',
        }"
      />
    </div>
  `,
})
export class SliderVertical {}
