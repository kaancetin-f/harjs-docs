import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider label="Disabled" disabled [value]="40" [config]="{ showValue: true, locale: 'en' }" />
      <har-slider label="Read only" readOnly [value]="60" [config]="{ showValue: true, locale: 'en' }" />
    </div>
  `,
})
export class SliderDisabled {}
