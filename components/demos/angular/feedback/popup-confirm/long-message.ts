import { Component, signal } from "@angular/core";
import { HarButton, HarPopupConfirm } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarPopupConfirm],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Review notes</button>
    <har-popup-confirm
      [isOpen]="open()"
      title="Promote with open notes?"
      message="Coverage is 94% and the bundle is in budget, but staging is two commits behind main. The changelog still needs the migration note, and QA wants a pass on the empty states before you promote."
      status="warning"
      [buttons]="{ cancel: {} }"
      (confirm)="open.set(false)"
    />
  `,
})
export class PopupConfirmLongMessage {
  readonly open = signal(false);
}
