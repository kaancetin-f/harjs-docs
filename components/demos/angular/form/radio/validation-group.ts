import { Component, signal } from "@angular/core";
import { HarRadio, HarRadioGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarRadio, HarRadioGroup],
  template: `
    <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
    <div style="min-height: var(--size-160)">
      <har-radio-group [(value)]="plan" title="Plan" [validation]="plan() ? undefined : { text: 'Select an option' }">
        <har-radio label="Starter" value="starter" />
        <har-radio label="Pro" value="pro" />
        <har-radio label="Enterprise" value="enterprise" />
      </har-radio-group>
    </div>
  `,
})
export class RadioValidationGroup {
  readonly plan = signal("");
}
