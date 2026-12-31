import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="width: 100%; max-width: 400px">
      <har-slider
        multiple
        label="Age"
        [value]="[40, 60]"
        [config]="{ showValue: true, thumb: { minSteps: 10 }, locale: 'en' }"
      />
    </div>
  `,
})
export class SliderMinSteps {}
