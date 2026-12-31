import { Component, signal } from "@angular/core";
import { HarInputDecimal } from "@harjs/angular-ui";

@Component({
  imports: [HarInputDecimal],
  template: `<har-input-decimal [(value)]="value" locale="tr-TR" placeholder="Amount" />`,
})
export class InputDecimal {
  readonly value = signal("");
}
