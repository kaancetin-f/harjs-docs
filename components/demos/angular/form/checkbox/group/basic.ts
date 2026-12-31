import { Component, signal } from "@angular/core";
import { HarCheckbox, HarCheckboxGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckbox, HarCheckboxGroup],
  template: `
    <har-checkbox-group title="Features">
      <har-checkbox [(checked)]="values.design" label="Design system" />
      <har-checkbox [(checked)]="values.docs" label="Documentation" />
      <har-checkbox [(checked)]="values.a11y" label="Accessibility" />
    </har-checkbox-group>
  `,
})
export class CheckboxGroupBasic {
  readonly values = { design: signal(true), docs: signal(false), a11y: signal(false) };
}
