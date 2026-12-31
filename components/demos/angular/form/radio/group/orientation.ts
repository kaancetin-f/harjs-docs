import { Component } from "@angular/core";
import { HarRadio, HarRadioGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarRadio, HarRadioGroup],
  template: `
    <har-radio-group value="one" title="Horizontal" orientation="horizontal">
      <har-radio label="One" value="one" />
      <har-radio label="Two" value="two" />
      <har-radio label="Three" value="three" />
    </har-radio-group>
  `,
})
export class RadioGroupOrientation {}
