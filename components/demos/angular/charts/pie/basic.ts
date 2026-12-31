import { Component } from "@angular/core";
import { HarPie } from "@harjs/angular-ui";

const orders = [
  { value: 420, text: "Delivered" },
  { value: 180, text: "In transit" },
  { value: 120, text: "Preparing" },
  { value: 80, text: "Cancelled" },
];

@Component({
  imports: [HarPie],
  template: `<har-pie title="Orders" [data]="orders" />`,
})
export class PieBasic {
  readonly orders = orders;
}
