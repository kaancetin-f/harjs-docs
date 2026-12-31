import { Component } from "@angular/core";
import { HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
      @for (size of sizes; track size) {
        <p harParagraph [size]="size">Body copy {{ size }}</p>
      }
    </har-flex>
  `,
})
export class TypographyParagraph {
  readonly sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
}
