import { Component, signal } from "@angular/core";
import { HarFlex, HarRadioCard } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarRadioCard],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 360px)">
      <har-radio-card [(selected)]="checked" title="Pro plan" description="Unlimited projects and priority support." />
    </har-flex>
  `,
})
export class RadioCardBasic {
  readonly checked = signal(false);
}
