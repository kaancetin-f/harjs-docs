import { Component, signal } from "@angular/core";
import { HarInputPhone } from "@harjs/angular-ui";

const options = [
  { value: "+90", text: "TR +90" },
  { value: "+1", text: "US +1" },
  { value: "+44", text: "UK +44" },
  { value: "+49", text: "DE +49" },
];

@Component({
  imports: [HarInputPhone],
  template: `
    <har-input-phone [(value)]="phone" [(option)]="country" placeholder="Phone" [options]="options" />
  `,
})
export class InputPhone {
  readonly options = options;
  readonly phone = signal("");
  readonly country = signal<string | undefined>("+90");
}
