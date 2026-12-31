import { Component } from "@angular/core";
import { HarAccordion } from "@harjs/angular-ui";

const ITEMS = [
  {
    key: "shipping",
    title: "Shipping",
    content: "Orders ship within two business days.",
  },
  {
    key: "returns",
    title: "Returns",
    content: "Return any item within 30 days of delivery.",
  },
  {
    key: "support",
    title: "Support",
    content: "Reach the team from the help center at any time.",
  },
];

@Component({
  imports: [HarAccordion],
  template: `
    <har-accordion [items]="items" [value]="['shipping']" style="width: 100%; max-width: 480px" />
  `,
})
export class AccordionBasic {
  readonly items = ITEMS;
}
