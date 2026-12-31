import { Component } from "@angular/core";
import { HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarRating],
  template: `<har-rating [value]="7" [config]="{ count: 10, locale: 'en' }" />`,
})
export class RatingCount {}
