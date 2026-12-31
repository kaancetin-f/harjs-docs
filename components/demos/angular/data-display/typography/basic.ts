import { Component } from "@angular/core";
import { HAR_TYPOGRAPHY, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HAR_TYPOGRAPHY, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <h2 harTitle size="lg">Product updates</h2>
      <p harParagraph>
        Press <kbd harKbd>⌘</kbd>&ngsp;<kbd harKbd>K</kbd> to search headings, body copy, quotes, and keys.
      </p>
      <blockquote harBlockquote cite="Ada Lovelace">
        The Analytical Engine weaves algebraic patterns, just as the Jacquard loom weaves flowers and leaves.
      </blockquote>
    </har-flex>
  `,
})
export class TypographyBasic {}
