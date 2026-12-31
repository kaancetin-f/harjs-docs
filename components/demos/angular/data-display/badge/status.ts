import { Component } from "@angular/core";
import { HarBadge, HarFlex } from "@harjs/angular-ui";

const items = [
  { status: "success", text: "Success" },
  { status: "danger", text: "Error" },
  { status: "secondary", text: "Default" },
  { status: "information", text: "Processing" },
  { status: "warning", text: "Warning" },
] as const;

@Component({
  imports: [HarBadge, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      @for (item of items; track item.status) {
        <har-badge [status]="item.status" [text]="item.text" />
      }
    </har-flex>
  `,
})
export class BadgeStatus {
  readonly items = items;
}
