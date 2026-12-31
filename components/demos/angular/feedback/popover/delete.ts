import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarPopover],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <har-popover
        title="Delete sprint?"
        message="Sprint 24 will be removed from the board. This cannot be undone."
        [config]="{ buttons: { okay: 'Delete', cancel: 'Cancel' } }"
        confirmable
        (confirm)="handleConfirm($event)"
      >
        <button harButton variant="outlined" color="red">Delete sprint</button>
      </har-popover>
      <p harParagraph size="sm" color="gray-600">{{ status() }}</p>
    </har-flex>
  `,
})
export class PopoverDelete {
  readonly status = signal("Sprint 24 is in review.");

  handleConfirm(confirm: boolean) {
    if (confirm) this.status.set("Sprint 24 was deleted.");
  }
}
