import { Component } from "@angular/core";
import { HarAccordion, HarFlex } from "@harjs/angular-ui";

const ITEMS = [
  {
    key: "one",
    title: "What is included?",
    content: "Every plan includes the core components.",
  },
  {
    key: "two",
    title: "Can I change plans?",
    content: "You can switch plans at any time.",
  },
];

@Component({
  imports: [HarAccordion, HarFlex],
  template: `
    <div style="width: 100%; max-width: 480px">
      <har-flex flexDirection="column" alignItems="stretch" gap="var(--space-24)" width="100%">
        <har-accordion [items]="items" [config]="{ indicator: 'chevron' }" />
        <har-accordion [items]="items" [config]="{ indicator: 'plus' }" />
        <har-accordion [items]="items" [config]="{ indicator: 'plus-minus' }" />
        <har-accordion [items]="items" [config]="{ indicator: 'chevron-close' }" />
      </har-flex>
    </div>
  `,
})
export class AccordionIndicators {
  readonly items = ITEMS;
}
