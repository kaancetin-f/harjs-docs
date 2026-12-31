import { Component, signal } from "@angular/core";
import { HarCheckboxCard, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckboxCard, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 360px)">
      <har-checkbox-card
        [(checked)]="checked"
        title="Pro plan"
        description="Unlimited projects and priority support."
      />
    </har-flex>
  `,
})
export class CheckboxCardBasic {
  readonly checked = signal(false);
}
