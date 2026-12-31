import { Component } from "@angular/core";
import { HarButton, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarPopover],
  template: `
    <har-popover message="Sprint 24 is ready to review.">
      <button harButton variant="outlined" color="primary">Show note</button>
    </har-popover>
  `,
})
export class PopoverBasic {}
