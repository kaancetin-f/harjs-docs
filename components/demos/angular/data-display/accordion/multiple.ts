import { Component } from "@angular/core";
import { HarAccordion } from "@harjs/angular-ui";

const ITEMS = [
  { key: "a", title: "Account", content: "Name, email and password." },
  {
    key: "b",
    title: "Notifications",
    content: "Choose which updates you receive.",
  },
  {
    key: "c",
    title: "Billing",
    content: "Only owners can change billing.",
    disabled: true,
  },
];

@Component({
  imports: [HarAccordion],
  template: `
    <har-accordion [items]="items" multiple [value]="['a', 'b']" style="width: 100%; max-width: 480px" />
  `,
})
export class AccordionMultiple {
  readonly items = ITEMS;
}
