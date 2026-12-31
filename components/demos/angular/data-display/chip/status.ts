import { Component } from "@angular/core";
import { HarChip, HarFlex } from "@harjs/angular-ui";

const items = [
  { text: "Active", color: "green" as const },
  { text: "In review", color: "blue" as const },
  { text: "Blocked", color: "red" as const },
  { text: "Draft", color: "gray" as const },
];

@Component({
  imports: [HarChip, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (item of items; track item.text) {
        <har-chip [text]="item.text" [color]="item.color" variant="surface" [border]="{ radius: 'full' }" />
      }
    </har-flex>
  `,
})
export class ChipStatus {
  readonly items = items;
}
