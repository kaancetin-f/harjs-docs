import { Component } from "@angular/core";
import { HarAlert, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      <har-alert
        status="information"
        heading="Scheduled maintenance"
        message="The dashboard will be read-only on Sunday between 02:00 and 03:00."
      />
      <har-alert
        status="danger"
        heading="Payment failed"
        message="The card was declined. Update the billing details to continue."
      />
    </har-flex>
  `,
})
export class AlertHeading {}
