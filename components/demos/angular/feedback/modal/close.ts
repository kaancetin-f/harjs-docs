import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarModal, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarModal, HarParagraph],
  template: `
    <button harButton variant="outlined" color="red" (click)="open.set(true)">Open locked overlay</button>
    <har-modal [(open)]="open" title="Confirm before leaving" size="md" disableCloseOnBackdrop disableCloseOnEsc>
      <har-flex flexDirection="column" gap="var(--space-16)">
        <p harParagraph>
          Backdrop click and Escape are off. Use the close control in the header, or Done. The close control stays in
          the header even without a title.
        </p>
        <button harButton color="primary" (click)="open.set(false)">Done</button>
      </har-flex>
    </har-modal>
  `,
})
export class ModalClose {
  readonly open = signal(false);
}
