import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarModal, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarModal, HarParagraph],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Open with footer</button>
    <ng-template #footer>
      <har-flex gap="var(--space-8)">
        <button harButton variant="outlined" color="gray" (click)="open.set(false)">Cancel</button>
        <button harButton color="primary" (click)="open.set(false)">Publish</button>
      </har-flex>
    </ng-template>
    <har-modal [(open)]="open" title="Publish Aurora" size="md" [footer]="footer">
      <p harParagraph>The production slot is yours. Publishing ships the current draft to harjs.design</p>
    </har-modal>
  `,
})
export class ModalFooter {
  readonly open = signal(false);
}
