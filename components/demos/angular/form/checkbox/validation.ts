import { Component, signal } from "@angular/core";
import { HarCheckbox } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckbox],
  template: `
    <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
    <div style="min-height: var(--space-40)">
      <har-checkbox
        [(checked)]="checked"
        label="Accept terms"
        [validation]="checked() ? undefined : { text: 'This field is required' }"
      />
    </div>
  `,
})
export class CheckboxValidation {
  readonly checked = signal(false);
}
