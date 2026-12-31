import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider aria-label="Without labels" [value]="40" [config]="{ marks: [0, 25, 50, 75, 100], locale: 'en' }" />
      <har-slider
        label="Progress"
        [value]="40"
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
export class SliderMarks {}
