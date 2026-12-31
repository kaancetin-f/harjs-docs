import { Component } from "@angular/core";
import { HarFlex, HarRating } from "@harjs/angular-ui";

const SIZES = ["xs", "sm", "md", "lg"] as const;

@Component({
  imports: [HarFlex, HarRating],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)">
      @for (size of sizes; track size) {
        <har-rating [size]="size" [value]="3" [aria-label]="'Size ' + size" [config]="{ locale: 'en' }" />
      }
    </har-flex>
  `,
})
export class RatingSizes {
  readonly sizes = SIZES;
}
