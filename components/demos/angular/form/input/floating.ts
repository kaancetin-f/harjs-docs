import { Component, signal } from "@angular/core";
import { HarInput } from "@harjs/angular-ui";

@Component({
  imports: [HarInput],
  template: `<har-input [(value)]="value" placeholder="Email" />`,
})
export class InputFloating {
  readonly value = signal("");
}
