import { Component, signal } from "@angular/core";
import { HarInputTextarea } from "@harjs/angular-ui";

@Component({
  imports: [HarInputTextarea],
  template: `<har-input-textarea [(value)]="value" label="Message" placeholder="Write a short note" />`,
})
export class InputTextarea {
  readonly value = signal("");
}
