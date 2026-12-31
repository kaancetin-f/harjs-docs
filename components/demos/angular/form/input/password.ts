import { Component, signal } from "@angular/core";
import { HarIcon, HarInput, HarInputIcon } from "@harjs/angular-ui";

@Component({
  imports: [HarIcon, HarInput, HarInputIcon],
  template: `
    <har-input [(value)]="value" label="Password" type="password">
      <har-input-icon position="start"><svg harIcon="Lock" [size]="16" /></har-input-icon>
    </har-input>
  `,
})
export class InputPassword {
  readonly value = signal("");
}
