import { Component, signal } from "@angular/core";
import { HarButton, HarPopupConfirm } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarPopupConfirm],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Confirm action</button>
    <har-popup-confirm
      [isOpen]="open()"
      title="Promote Sprint 24?"
      message="Production will receive the current staging build."
      status="information"
      [buttons]="{ cancel: {} }"
      (confirm)="open.set(false)"
    />
  `,
})
export class PopupConfirmBasic {
  readonly open = signal(false);
}
