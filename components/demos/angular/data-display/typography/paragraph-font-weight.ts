import { Component } from "@angular/core";
import { HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
      @for (weight of weights; track weight) {
        <p harParagraph size="md" [fontWeight]="weight">Weight {{ weight }}</p>
      }
    </har-flex>
  `,
})
export class TypographyParagraphFontWeight {
  readonly weights = ["400", "500", "600", "700", "800"] as const;
}
