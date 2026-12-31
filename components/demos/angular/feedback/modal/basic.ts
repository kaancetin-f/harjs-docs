import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarModal, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarModal, HarParagraph],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Open modal</button>
    <har-modal [(open)]="open" title="Release notes" description="Sprint 24 status for Aurora." size="md">
      <har-flex flexDirection="column" gap="var(--space-12)">
        <p harParagraph>
          Sprint 24 is on track. Design is signed off, the API review is in progress, and docs are catching up.
        </p>
        <p harParagraph color="gray-500">Updated 2 hours ago.</p>
      </har-flex>
    </har-modal>
  `,
})
export class ModalBasic {
  readonly open = signal(false);
}
