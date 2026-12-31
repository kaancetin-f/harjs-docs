import { Component, signal } from "@angular/core";
import { HarFlex, HarParagraph, HarRating } from "@harjs/angular-ui";

const TEXTS = ["Not rated", "Poor", "Fair", "Good", "Very good", "Excellent"];

@Component({
  imports: [HarFlex, HarParagraph, HarRating],
  template: `
    <har-flex alignItems="center" gap="var(--space-12)">
      <har-rating [(value)]="value" [config]="config" (hoverChange)="hovered.set($event)" />
      <p harParagraph>{{ texts[hovered() ?? value()] }}</p>
    </har-flex>
  `,
})
export class RatingHover {
  readonly texts = TEXTS;
  readonly value = signal(3);
  readonly hovered = signal<number | null>(null);
  readonly config = { texts: { value: (rating: number) => TEXTS[rating] }, locale: "en" };
}
