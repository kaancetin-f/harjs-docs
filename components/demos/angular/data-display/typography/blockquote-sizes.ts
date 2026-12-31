import { Component } from "@angular/core";
import { HarBlockquote, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBlockquote, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      @for (size of sizes; track size) {
        <blockquote harBlockquote [size]="size" cite="size {{ size }}">Quoted copy at {{ size }}.</blockquote>
      }
    </har-flex>
  `,
})
export class TypographyBlockquoteSizes {
  readonly sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
}
