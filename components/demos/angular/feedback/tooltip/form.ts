import { Component } from "@angular/core";
import { HarButton, HarFlex, HarInput, HarTooltip } from "@harjs/angular-ui";

const icon = { element: "Info" as const };

@Component({
  imports: [HarButton, HarFlex, HarInput, HarTooltip],
  template: `
    <har-flex alignItems="center" gap="var(--space-8)">
      <har-input placeholder="Workspace slug" />
      <har-tooltip text="Lowercase letters, numbers, and hyphens. Used in the public URL.">
        <button
          harButton
          variant="outlined"
          color="gray"
          shape="square"
          aria-label="About workspace slug"
          [icon]="icon"
        ></button>
      </har-tooltip>
    </har-flex>
  `,
})
export class TooltipForm {
  readonly icon = icon;
}
