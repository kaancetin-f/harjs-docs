import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarRating],
  template: `
    <!-- novalidate: tarayıcı uyarısı yerine bileşenin doğrulama metni gösterilir -->
    <form novalidate (submit)="$event.preventDefault(); submitted.set(true)">
      <har-flex flexDirection="column" alignItems="flex-start" gap="var(--space-16)">
        <har-rating
          [(value)]="value"
          label="Overall rating"
          name="rating"
          required
          [validation]="submitted() && !value() ? { text: 'Select a rating' } : undefined"
          [config]="{ locale: 'en' }"
        />
        <button harButton type="submit" size="sm">Submit</button>
      </har-flex>
    </form>
  `,
})
export class RatingForm {
  readonly value = signal(0);
  readonly submitted = signal(false);
}
