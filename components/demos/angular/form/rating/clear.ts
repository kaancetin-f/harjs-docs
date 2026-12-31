import { Component } from "@angular/core";
import { HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarRating],
  template: `<har-rating [value]="3" [config]="{ clear: true, locale: 'en' }" />`,
})
export class RatingClear {}
