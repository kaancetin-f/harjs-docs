import { Component, signal } from "@angular/core";
import { HarRadio, HarRadioGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarRadio, HarRadioGroup],
  template: `
    <har-radio-group [(value)]="plan" title="Plan">
      <har-radio label="Starter" value="starter" />
      <har-radio label="Pro" value="pro" />
      <har-radio label="Enterprise" value="enterprise" />
    </har-radio-group>
  `,
})
export class RadioGroupBasic {
  readonly plan = signal("starter");
}
