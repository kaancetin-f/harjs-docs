import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarPopupConfirm } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarPopupConfirm],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <button harButton variant="outlined" color="red" (click)="open.set(true)">Delete sprint</button>
      <har-popup-confirm
        [isOpen]="open()"
        title="Delete this record?"
        message="Sprint 24 will be removed from the board. This cannot be undone."
        status="delete"
        [buttons]="{ okay: { children: 'Delete' }, cancel: { children: 'Keep sprint' } }"
        (confirm)="settle($event)"
      />
      <p harParagraph size="sm" color="gray-600">{{ status() }}</p>
    </har-flex>
  `,
})
export class PopupConfirmDelete {
  readonly open = signal(false);
  readonly status = signal("Sprint 24 is in review.");

  settle(confirmed: boolean) {
    this.open.set(false);
    if (confirmed) this.status.set("Sprint 24 was deleted.");
  }
}
