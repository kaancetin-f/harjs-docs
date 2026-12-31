import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarPopover],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <har-popover
        title="Promote to production?"
        message="Sprint 24 will go live for every workspace."
        [config]="{ buttons: { okay: 'Promote', cancel: 'Keep staging' } }"
        confirmable
        (confirm)="result.set($event ? 'Promoted' : 'Kept in staging')"
      >
        <button harButton variant="outlined" color="primary">Promote</button>
      </har-popover>
      <p harParagraph size="sm" color="gray-600">{{ result() }}</p>
    </har-flex>
  `,
})
export class PopoverConfirmation {
  readonly result = signal("Waiting");
}
