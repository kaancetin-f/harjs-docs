import { Component } from "@angular/core";
import { HarBlockquote, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBlockquote, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      @for (color of colors; track color) {
        <blockquote harBlockquote [color]="color" [cite]="color">A quoted passage with a {{ color }} accent bar.</blockquote>
      }
    </har-flex>
  `,
})
export class TypographyBlockquoteColors {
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
