import { Component } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarPopover],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <har-popover
        title="Keyboard"
        message="Escape closes the popover. Tab cycles the actions. Shift+Tab reverses."
        [config]="{ buttons: { okay: 'Got it', cancel: 'Close' } }"
        confirmable
        (confirm)="(undefined)"
      >
        <button harButton variant="outlined" color="primary">Open with keyboard</button>
      </har-popover>
      <p harParagraph size="sm" color="gray-600">Focus the trigger, press Enter or Space, then Escape to dismiss.</p>
    </har-flex>
  `,
})
export class PopoverKeyboard {}
