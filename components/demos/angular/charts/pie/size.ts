import { Component } from "@angular/core";
import { HarPie } from "@harjs/angular-ui";

const traffic = [
  { value: 60, text: "Mobile" },
  { value: 30, text: "Desktop" },
  { value: 10, text: "Tablet" },
];

@Component({
  imports: [HarPie],
  template: `<har-pie title="Traffic" [data]="traffic" [size]="120" />`,
})
export class PieSize {
  readonly traffic = traffic;
}
