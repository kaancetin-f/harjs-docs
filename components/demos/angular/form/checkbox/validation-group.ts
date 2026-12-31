import { Component, computed, signal } from "@angular/core";
import { HarCheckbox, HarCheckboxGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckbox, HarCheckboxGroup],
  template: `
    <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
    <div style="min-height: var(--size-160)">
      <har-checkbox-group
        title="Features"
        [validation]="hasSelection() ? undefined : { text: 'Select at least one option' }"
      >
        <har-checkbox [(checked)]="values.design" label="Design system" />
        <har-checkbox [(checked)]="values.docs" label="Documentation" />
        <har-checkbox [(checked)]="values.a11y" label="Accessibility" />
      </har-checkbox-group>
    </div>
  `,
})
export class CheckboxValidationGroup {
  readonly values = { design: signal(false), docs: signal(false), a11y: signal(false) };
  readonly hasSelection = computed(() => Object.values(this.values).some((value) => value()));
}
