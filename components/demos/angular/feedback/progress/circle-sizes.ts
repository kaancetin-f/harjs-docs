import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-16)">
      @for (size of sizes; track size) {
        <har-flex flexDirection="column" alignItems="center" gap="var(--space-8)">
          <p harParagraph>{{ size }}</p>
          <har-progress type="circle" [value]="64" [size]="size" isVisibleValue />
        </har-flex>
      }
    </har-flex>
  `,
})
export class ProgressCircleSizes {
  readonly sizes = sizes;
}
