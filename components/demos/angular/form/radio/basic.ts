import { Component, signal } from "@angular/core";
import { HarRadio } from "@harjs/angular-ui";

@Component({
  imports: [HarRadio],
  template: `
    <har-radio [(selected)]="checked" label="Email notifications" description="Send updates to your inbox." />
  `,
})
export class RadioBasic {
  readonly checked = signal(false);
}
