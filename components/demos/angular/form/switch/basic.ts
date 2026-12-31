import { Component, signal } from "@angular/core";
import { HarSwitch } from "@harjs/angular-ui";

@Component({
  imports: [HarSwitch],
  template: `
    <har-switch [(checked)]="checked" label="Notifications" description="Get notified about new activity." />
  `,
})
export class SwitchBasic {
  readonly checked = signal(false);
}
