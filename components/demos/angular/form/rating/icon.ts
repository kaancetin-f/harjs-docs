import { Component } from "@angular/core";
import { HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarRating],
  template: `<har-rating color="red" [value]="3" [config]="{ icon: 'Heart-Fill', locale: 'en' }" />`,
})
export class RatingIcon {}
