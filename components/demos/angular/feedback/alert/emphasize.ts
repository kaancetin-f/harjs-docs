import { Component } from "@angular/core";
import { HarAlert, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      <har-alert status="danger" message="The email field is required." [emphasize]="['email']" />
      <har-alert
        status="warning"
        message="Replace production with staging before you deploy."
        [emphasize]="['production', 'staging']"
      />
    </har-flex>
  `,
})
export class AlertEmphasize {}
