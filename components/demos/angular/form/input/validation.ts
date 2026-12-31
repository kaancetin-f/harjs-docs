import { Component } from "@angular/core";
import { HarInput } from "@harjs/angular-ui";

@Component({
  imports: [HarInput],
  template: `<har-input placeholder="Username" [validation]="{ text: 'Username is required' }" />`,
})
export class InputValidation {}
