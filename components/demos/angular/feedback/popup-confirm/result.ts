import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarPopupConfirm } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarPopupConfirm],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <button harButton variant="outlined" color="primary" (click)="open.set(true)">Promote</button>
      <har-popup-confirm
        [isOpen]="open()"
        title="Promote to production?"
        message="Sprint 24 will go live for every workspace."
        status="success"
        [buttons]="{ okay: { children: 'Promote' }, cancel: { children: 'Keep staging' } }"
        (confirm)="settle($event)"
      />
      <p harParagraph size="sm" color="gray-600">{{ result() }}</p>
    </har-flex>
  `,
})
export class PopupConfirmResult {
  readonly open = signal(false);
  readonly result = signal("Waiting");

  settle(confirmed: boolean) {
    this.open.set(false);
    this.result.set(confirmed ? "Promoted" : "Kept in staging");
  }
}
