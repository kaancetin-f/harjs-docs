import { Component } from "@angular/core";
import { HarButton, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarPopover],
  template: `
    <har-popover
      fullWidth
      title="Full-width trigger"
      message="fullWidth stretches the trigger wrapper, not the floating panel."
    >
      <button harButton variant="outlined" color="primary" fullWidth>Open along the row</button>
    </har-popover>
  `,
})
export class PopoverFullWidth {}
