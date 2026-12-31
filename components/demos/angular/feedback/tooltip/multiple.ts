import { Component } from "@angular/core";
import { HarButton, HarTooltip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarTooltip],
  template: `
    <har-tooltip [text]="['First information', 'Second information', 'Third information']">
      <button harButton variant="outlined" color="primary">Multiple lines</button>
    </har-tooltip>
  `,
})
export class TooltipMultiple {}
