import { Component } from "@angular/core";
import { HarFlex, HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarRating],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)">
      <har-rating readOnly [value]="3" [config]="{ locale: 'en' }" />
      <har-rating readOnly [value]="4.3" [config]="{ locale: 'en' }" />
    </har-flex>
  `,
})
export class RatingReadOnly {}
