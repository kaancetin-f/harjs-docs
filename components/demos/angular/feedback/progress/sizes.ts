import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      @for (size of sizes; track size) {
        <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
          <p harParagraph>{{ size }}</p>
          <har-progress [value]="64" [size]="size" />
        </har-flex>
      }
    </har-flex>
  `,
})
export class ProgressSizes {
  readonly sizes = sizes;
}
