import { Component } from "@angular/core";
import { HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarRating],
  template: `<har-rating label="Delivery" [value]="3" disabled [config]="{ locale: 'en' }" />`,
})
export class RatingDisabled {}
