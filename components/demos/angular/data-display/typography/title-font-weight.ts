import { Component } from "@angular/core";
import { HarFlex, HarTitle } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarTitle],
  template: `
    <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
      @for (weight of weights; track weight) {
        <h3 harTitle size="lg" [fontWeight]="weight">Weight {{ weight }}</h3>
      }
    </har-flex>
  `,
})
export class TypographyTitleFontWeight {
  readonly weights = ["400", "500", "600", "700", "800"] as const;
}
