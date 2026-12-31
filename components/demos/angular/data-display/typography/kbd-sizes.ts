import { Component } from "@angular/core";
import { HarFlex, HarKbd } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarKbd],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-end" gap="var(--space-8)">
      @for (size of sizes; track size) {
        <kbd harKbd [size]="size">⌘</kbd>
      }
    </har-flex>
  `,
})
export class TypographyKbdSizes {
  readonly sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
}
