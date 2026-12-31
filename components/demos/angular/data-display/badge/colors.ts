import { Component } from "@angular/core";
import { HarBadge, HarFlex } from "@harjs/angular-ui";

const colors = ["pink", "red", "yellow", "orange", "cyan", "green", "blue", "purple", "gray", "teal"] as const;

@Component({
  imports: [HarBadge, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      @for (color of colors; track color) {
        <har-badge [color]="color" [text]="color" />
      }
    </har-flex>
  `,
})
export class BadgeColors {
  readonly colors = colors;
}
