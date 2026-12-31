import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="width: 100%; max-width: 400px">
      <har-slider aria-label="Volume" [value]="40" [config]="{ locale: 'en' }" />
    </div>
  `,
})
export class SliderBasic {}
