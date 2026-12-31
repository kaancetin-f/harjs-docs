import { Component } from "@angular/core";
import { HarAlert, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      <har-alert status="success" message="Aurora is live. The production slot is yours." />
      <har-alert status="warning" message="Two API contracts drifted. Merge stays blocked until review lands." />
    </har-flex>
  `,
})
export class AlertBasic {}
