import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarRating],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-16)">
      <har-rating [(value)]="value" [config]="{ locale: 'en' }" />
      <button harButton size="sm" variant="outlined" color="gray" (click)="value.set(5)">Set to 5</button>
      <button harButton size="sm" variant="borderless" color="gray" (click)="value.set(0)">Reset</button>
    </har-flex>
  `,
})
export class RatingControlled {
  readonly value = signal(3);
}
