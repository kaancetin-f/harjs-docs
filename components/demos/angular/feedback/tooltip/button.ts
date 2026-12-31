import { Component } from "@angular/core";
import { HarButton, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarTooltip],
  template: `
    <har-tooltip text="Save the current draft"><button harButton color="primary">Save</button></har-tooltip>
  `,
})
export class TooltipButton {}
