import { Component } from "@angular/core";
import { HarButton, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarTooltip],
  template: `
    <div style="display: flex; justify-content: space-between; width: 100%; max-width: 22rem">
      <har-tooltip text="Flips when the left edge has no room" direction="left">
        <button harButton variant="outlined" color="primary">Left edge</button>
      </har-tooltip>
      <har-tooltip text="Stays inside the viewport near the right edge" direction="right">
        <button harButton variant="outlined" color="primary">Right edge</button>
      </har-tooltip>
    </div>
  `,
})
export class TooltipResponsive {}
