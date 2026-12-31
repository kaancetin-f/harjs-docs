import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarPopupConfirm } from "@harjs/angular-ui";

const statuses = [
  { status: "success", color: "green", label: "Success" },
  { status: "save", color: "green", label: "Save" },
  { status: "warning", color: "orange", label: "Warning" },
  { status: "information", color: "cyan", label: "Information" },
  { status: "error", color: "red", label: "Error" },
  { status: "delete", color: "red", label: "Delete" },
] as const;

@Component({
  imports: [HarButton, HarFlex, HarPopupConfirm],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      @for (item of statuses; track item.status) {
        <button harButton variant="outlined" [color]="item.color" (click)="show(item)">{{ item.label }}</button>
      }
      <har-popup-confirm
        [isOpen]="open()"
        [title]="active().label"
        message="The confirm control uses the status color. Cancel stays outlined gray."
        [status]="active().status"
        [buttons]="{ cancel: {} }"
        (confirm)="open.set(false)"
      />
    </har-flex>
  `,
})
export class PopupConfirmStatus {
  readonly statuses = statuses;
  readonly open = signal(false);
  readonly active = signal<(typeof statuses)[number]>(statuses[0]);

  show(item: (typeof statuses)[number]) {
    this.active.set(item);
    this.open.set(true);
  }
}
