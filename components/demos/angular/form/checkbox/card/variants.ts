import { Component } from "@angular/core";
import { HarCheckboxCard, HarFlex } from "@harjs/angular-ui";

const cards = [
  { label: "Neutral outlined (default)", variant: "outlined", color: "white" },
  { label: "Blue outlined", variant: "outlined", color: "blue" },
  { label: "Blue subtle", variant: "surface-borderless", color: "blue" },
  { label: "Blue filled", variant: "filled", color: "blue" },
] as const;

@Component({
  imports: [HarCheckboxCard, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="min(100%, 420px)">
      @for (card of cards; track card.label; let index = $index) {
        <har-checkbox-card
          [title]="card.label"
          description="The whole card toggles this option."
          [variant]="card.variant"
          [color]="card.color"
          [checked]="index === 0"
        />
      }
    </har-flex>
  `,
})
export class CheckboxCardVariants {
  readonly cards = cards;
}
