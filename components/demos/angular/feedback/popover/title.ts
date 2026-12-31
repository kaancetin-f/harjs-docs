import { Component } from "@angular/core";
import { HarButton, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarPopover],
  template: `
    <har-popover title="Sprint 24" message="Design is signed off. API review is next.">
      <button harButton variant="outlined" color="primary">Sprint status</button>
    </har-popover>
  `,
})
export class PopoverTitle {}
