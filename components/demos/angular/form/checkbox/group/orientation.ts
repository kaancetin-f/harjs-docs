import { Component } from "@angular/core";
import { HarCheckbox, HarCheckboxGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckbox, HarCheckboxGroup],
  template: `
    <har-checkbox-group title="Horizontal" orientation="horizontal">
      <har-checkbox label="One" [checked]="true" />
      <har-checkbox label="Two" />
      <har-checkbox label="Three" />
    </har-checkbox-group>
  `,
})
export class CheckboxGroupOrientation {}
