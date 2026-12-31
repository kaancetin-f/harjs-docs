import { Component } from "@angular/core";
import { HarButton, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarTooltip],
  template: `
    <har-tooltip text="This is a tooltip">
      <button harButton variant="outlined" color="primary">Hover me</button>
    </har-tooltip>
  `,
})
export class TooltipBasic {}
