import { Component } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarTooltip],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <har-tooltip text="Opens on focus. Escape dismisses. Tab away to close.">
        <button harButton variant="outlined" color="primary">Focus me</button>
      </har-tooltip>
      <p harParagraph size="sm" color="gray-600">
        Tab to the button. The tooltip opens with keyboard focus. Escape hides it without leaving the page.
      </p>
    </har-flex>
  `,
})
export class TooltipKeyboard {}
