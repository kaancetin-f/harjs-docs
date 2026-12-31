import { Component, signal } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <!-- Doğrulama metni açılıp kapanırken slider yerinde kalsın: alan önceden ayrılır -->
    <div style="width: 100%; max-width: 400px; min-height: var(--space-80)">
      <har-slider
        [(value)]="seats"
        label="Seats"
        [validation]="seats() < 5 ? { text: 'Choose at least 5 seats' } : undefined"
        [config]="{ max: 20, showValue: true, locale: 'en' }"
      />
    </div>
  `,
})
export class SliderValidation {
  readonly seats = signal(2);
}
