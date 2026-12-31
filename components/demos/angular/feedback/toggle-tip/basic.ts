import { Component } from "@angular/core";
import { HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarToggleTip],
  template: `<har-toggle-tip content="Prices include VAT." [config]="{ locale: 'en' }" />`,
})
export class ToggleTipBasic {}
