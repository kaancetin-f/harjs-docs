import { Component } from "@angular/core";
import { HarFlex, HarSpinner } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSpinner],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (status of statuses; track status) {
        <har-spinner [status]="status" />
      }
    </har-flex>
  `,
})
export class SpinnerStatus {
  readonly statuses = ["primary", "secondary", "information", "success", "warning", "danger"] as const;
}
