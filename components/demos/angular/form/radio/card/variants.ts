import { Component } from "@angular/core";
import { HarFlex, HarRadioCard } from "@harjs/angular-ui";

const cards = [
  { label: "Neutral outlined (default)", variant: "outlined", color: "white" },
  { label: "Blue outlined", variant: "outlined", color: "blue" },
  { label: "Blue subtle", variant: "surface-borderless", color: "blue" },
  { label: "Blue filled", variant: "filled", color: "blue" },
] as const;

@Component({
  imports: [HarFlex, HarRadioCard],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="min(100%, 420px)">
      @for (card of cards; track card.label; let index = $index) {
        <har-radio-card
          [title]="card.label"
          description="The whole card toggles this option."
          [variant]="card.variant"
          [color]="card.color"
          [selected]="index === 0"
          [name]="'card-variants-' + index"
        />
      }
    </har-flex>
  `,
})
export class RadioCardVariants {
  readonly cards = cards;
}
