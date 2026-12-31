import { Component } from "@angular/core";
import { HarButton, HarFlex, HarInput, HarParagraph, HarTooltip } from "@harjs/angular-ui";

const icon = { element: "Info" as const };

@Component({
  imports: [HarButton, HarFlex, HarInput, HarParagraph, HarTooltip],
  template: `
    <har-flex flexDirection="column" gap="var(--space-8)" width="22rem">
      <har-flex alignItems="center" gap="var(--space-8)">
        <p harParagraph size="sm">Retention window</p>
        <har-tooltip text="How long completed jobs stay in the archive before they are removed.">
          <button
            harButton
            variant="borderless"
            color="gray"
            shape="square"
            size="sm"
            aria-label="What this field is for"
            [icon]="icon"
          ></button>
        </har-tooltip>
      </har-flex>
      <har-input placeholder="30 days" />
    </har-flex>
  `,
})
export class TooltipRealWorld {
  readonly icon = icon;
}
