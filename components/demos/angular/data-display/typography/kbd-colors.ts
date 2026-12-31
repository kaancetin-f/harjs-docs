import { Component } from "@angular/core";
import { HarFlex, HarKbd } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarKbd],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      @for (color of colors; track color) {
        <kbd harKbd [color]="color">⌘</kbd>
      }
    </har-flex>
  `,
})
export class TypographyKbdColors {
  readonly colors = [
    "blue",
    "purple",
    "pink",
    "red",
    "orange",
    "yellow",
    "green",
    "teal",
    "cyan",
    "gray",
    "white",
  ] as const;
}
