import { Component, signal } from "@angular/core";
import { HarButton, HarModal, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarModal, HarParagraph],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Open with confirm close</button>
    <har-modal [(open)]="open" title="Edit draft" size="md" [closePopover]="closePopover">
      <p harParagraph>The header close control opens a Popover first. Confirming Discard sets \`open\` to \`false\`.</p>
    </har-modal>
  `,
})
export class ModalClosePopover {
  readonly open = signal(false);
  readonly closePopover = {
    title: "Discard draft?",
    message: "Unsaved changes will be lost.",
    onConfirm: (confirm: boolean) => {
      if (confirm) this.open.set(false);
    },
    config: { buttons: { okay: "Discard", cancel: "Keep editing" } },
  };
}
