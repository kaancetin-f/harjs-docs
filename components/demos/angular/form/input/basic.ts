import { Component, signal } from "@angular/core";
import { HarInput } from "@harjs/angular-ui";

@Component({
  imports: [HarInput],
  template: `<har-input [(value)]="value" label="Email" placeholder="name@example.com" required />`,
})
export class InputBasic {
  readonly value = signal("");
}
