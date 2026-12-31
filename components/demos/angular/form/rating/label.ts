import { Component } from "@angular/core";
import { HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarRating],
  template: `
    <har-rating
      label="Delivery"
      description="How fast did your order arrive?"
      [value]="4"
      [config]="{ locale: 'en' }"
    />
  `,
})
export class RatingLabel {}
