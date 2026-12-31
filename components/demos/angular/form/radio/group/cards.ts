import { Component, signal } from "@angular/core";
import { HarFlex, HarRadioCard, HarRadioGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarRadioCard, HarRadioGroup],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-radio-group [(value)]="vertical" title="Vertical">
        <har-radio-card value="starter" title="Starter" description="For small teams getting started." />
        <har-radio-card value="pro" title="Pro" description="Unlimited projects and priority support." />
      </har-radio-group>
      <har-radio-group [(value)]="horizontal" title="Horizontal" orientation="horizontal">
        <har-radio-card value="starter" title="Starter" description="For small teams getting started." />
        <har-radio-card value="pro" title="Pro" description="Unlimited projects and priority support." />
      </har-radio-group>
    </har-flex>
  `,
})
export class RadioGroupCards {
  readonly vertical = signal("starter");
  readonly horizontal = signal("starter");
}
