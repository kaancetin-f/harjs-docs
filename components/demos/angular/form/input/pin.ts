import { Component, signal } from "@angular/core";
import { HarInputPin } from "@harjs/angular-ui";

@Component({
  imports: [HarInputPin],
  template: `<har-input-pin [(value)]="value" [character]="4" />`,
})
export class InputPin {
  readonly value = signal("");
}
