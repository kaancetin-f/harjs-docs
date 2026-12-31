import { Component, signal } from "@angular/core";
import { HarSwitch } from "@harjs/angular-ui";

@Component({
  imports: [HarSwitch],
  template: `
    <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
    <div style="min-height: var(--space-40)">
      <har-switch
        [(checked)]="checked"
        label="Enable two-factor authentication"
        [validation]="!checked() ? { text: 'This field is required' } : undefined"
      />
    </div>
  `,
})
export class SwitchValidation {
  readonly checked = signal(false);
}
