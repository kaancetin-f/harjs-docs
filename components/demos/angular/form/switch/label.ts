import { Component, signal } from "@angular/core";
import { HarSwitch } from "@harjs/angular-ui";

@Component({
  imports: [HarSwitch],
  template: `<har-switch [(checked)]="checked" label="Email notifications" />`,
})
export class SwitchLabel {
  readonly checked = signal(true);
}
