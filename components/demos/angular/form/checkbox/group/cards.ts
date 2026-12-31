import { Component } from "@angular/core";
import { HarCheckboxCard, HarCheckboxGroup, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckboxCard, HarCheckboxGroup, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-checkbox-group title="Vertical" orientation="vertical" variant="outlined">
        <har-checkbox-card title="Starter" description="For small teams getting started." [checked]="true" />
        <har-checkbox-card title="Pro" description="Unlimited projects and priority support." />
      </har-checkbox-group>
      <har-checkbox-group title="Horizontal" orientation="horizontal" variant="outlined">
        <har-checkbox-card title="Starter" description="For small teams getting started." [checked]="true" />
        <har-checkbox-card title="Pro" description="Unlimited projects and priority support." />
      </har-checkbox-group>
    </har-flex>
  `,
})
export class CheckboxGroupCards {}
