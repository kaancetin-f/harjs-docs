import { Component, signal } from "@angular/core";
import { HarCheckbox } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckbox],
  template: `
    <har-checkbox
      [(checked)]="checked"
      label="Include weekly summary"
      description="Receive a short overview of recent activity."
    />
  `,
})
export class CheckboxBasic {
  readonly checked = signal(false);
}
