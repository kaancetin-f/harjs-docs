import { Component } from "@angular/core";
import { HarAlert, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarFlex],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-12)" width="100%">
      @for (item of items; track item.status) {
        <div style="flex: 1 1 16rem; min-width: 0">
          <har-alert [status]="item.status" [message]="item.message" />
        </div>
      }
    </har-flex>
  `,
})
export class AlertStatus {
  readonly items = [
    { status: "information", message: "A new version is ready. Install when the window is clear." },
    { status: "success", message: "Checks passed. Coverage is 94% and the bundle is in budget." },
    { status: "warning", message: "Staging is two commits behind. Sync before you promote." },
    { status: "danger", message: "INV-2041 was declined. Update billing to keep the workspace." },
  ] as const;
}
