import { Component, signal } from "@angular/core";
import { HarButton, HarPopupConfirm } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarPopupConfirm],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Custom labels</button>
    <har-popup-confirm
      [isOpen]="open()"
      title="Save draft?"
      message="Keep the current copy in drafts before you leave."
      status="save"
      [buttons]="{
        okay: { children: 'Save draft', color: 'green' },
        cancel: { children: 'Discard', color: 'red' },
      }"
      (confirm)="open.set(false)"
    />
  `,
})
export class PopupConfirmCustomButtons {
  readonly open = signal(false);
}
