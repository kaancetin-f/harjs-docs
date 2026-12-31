import { Component } from "@angular/core";
import { HarAlert, HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarButton, HarFlex],
  template: `
    <har-alert status="warning">
      <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-12)" flexWrap="wrap">
        <div><strong>Review the API contract.</strong> Two endpoints drifted from the spec.</div>
        <button harButton variant="outlined" color="primary" size="sm">Open diff</button>
      </har-flex>
    </har-alert>
  `,
})
export class AlertChildren {}
