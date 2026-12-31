import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider label="contain" [config]="{ thumb: { alignment: 'contain' }, locale: 'en' }" />
      <har-slider label="center" [config]="{ thumb: { alignment: 'center' }, locale: 'en' }" />
    </div>
  `,
})
export class SliderAlignment {}
