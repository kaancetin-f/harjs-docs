import { Component } from "@angular/core";
import { HarBlockquote } from "@harjs/angular-ui";

@Component({
  imports: [HarBlockquote],
  template: `
    <blockquote harBlockquote cite="Ada Lovelace">
      The Analytical Engine weaves algebraic patterns, just as the Jacquard loom weaves flowers and leaves.
    </blockquote>
  `,
})
export class TypographyBlockquote {}
