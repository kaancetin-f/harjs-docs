import { Component } from "@angular/core";
import { HarButton, HarFlex, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarTooltip],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <har-tooltip text="Preferred side: top" direction="top">
        <button harButton variant="outlined" color="primary">Top</button>
      </har-tooltip>
      <har-tooltip text="Preferred side: right" direction="right">
        <button harButton variant="outlined" color="primary">Right</button>
      </har-tooltip>
      <har-tooltip text="Preferred side: bottom" direction="bottom">
        <button harButton variant="outlined" color="primary">Bottom</button>
      </har-tooltip>
      <har-tooltip text="Preferred side: left" direction="left">
        <button harButton variant="outlined" color="primary">Left</button>
      </har-tooltip>
    </har-flex>
  `,
})
export class TooltipDirections {}
