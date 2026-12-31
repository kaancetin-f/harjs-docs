import { Component, signal } from "@angular/core";
import { HarRadio } from "@harjs/angular-ui";

@Component({
  imports: [HarRadio],
  template: `
    <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
    <div style="min-height: var(--space-40)">
      <har-radio
        [(selected)]="checked"
        label="Notify me"
        [validation]="checked() ? undefined : { text: 'This field is required' }"
      />
    </div>
  `,
})
export class RadioValidation {
  readonly checked = signal(false);
}
