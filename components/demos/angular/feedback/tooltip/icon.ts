import { Component } from "@angular/core";
import { HarButton, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarTooltip],
  template: `
    <har-tooltip text="Open the column manager">
      <button
        harButton
        variant="outlined"
        color="blue"
        shape="square"
        aria-label="Open the column manager"
        [icon]="{ element: 'Info' }"
      ></button>
    </har-tooltip>
  `,
})
export class TooltipIcon {}
