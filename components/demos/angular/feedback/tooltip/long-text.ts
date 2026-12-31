import { Component } from "@angular/core";
import { HarButton, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarTooltip],
  template: `
    <har-tooltip
      text="The token is scoped to this workspace. Rotate it from Settings if a client is lost or a leak is suspected."
    >
      <button harButton variant="outlined" color="primary">Long hint</button>
    </har-tooltip>
  `,
})
export class TooltipLongText {}
