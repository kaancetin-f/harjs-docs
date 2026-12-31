import { Component } from "@angular/core";
import { HarFlex, HarInput } from "@harjs/angular-ui";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

@Component({
  imports: [HarFlex, HarInput],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      @for (size of sizes; track size) {
        <har-input [size]="size" [placeholder]="size" />
      }
    </har-flex>
  `,
})
export class InputSizes {
  readonly sizes = sizes;
}
