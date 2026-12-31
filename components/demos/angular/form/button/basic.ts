import { Component } from "@angular/core";
import { HarButton } from "@harjs/angular-ui";

@Component({
  imports: [HarButton],
  template: `<button harButton color="primary">Button</button>`,
})
export class ButtonBasic {}
