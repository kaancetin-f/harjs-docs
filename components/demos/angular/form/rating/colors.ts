import { Component } from "@angular/core";
import { HarRating } from "@harjs/angular-ui";

const COLORS = [
  "primary",
  "gray",
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "cyan",
  "blue",
  "purple",
  "pink",
] as const;

@Component({
  imports: [HarRating],
  template: `
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: var(--space-16); width: 100%"
    >
      @for (color of colors; track color) {
        <har-rating [label]="color" [color]="color" [value]="3" [config]="{ locale: 'en' }" />
      }
    </div>
  `,
})
export class RatingColors {
  readonly colors = COLORS;
}
