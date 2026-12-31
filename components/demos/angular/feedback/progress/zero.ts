import { Component } from "@angular/core";
import { HarProgress } from "@harjs/angular-ui";

@Component({
  imports: [HarProgress],
  template: `<har-progress [value]="0" />`,
})
export class ProgressZero {}
