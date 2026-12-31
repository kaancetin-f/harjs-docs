import { Component } from "@angular/core";
import { HarButton, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarPopover],
  template: `
    <div style="width: 100%; max-width: 16rem">
      <har-popover
        fullWidth
        title="Fits the viewport"
        message="The panel clamps to the viewport with a gutter. On a narrow screen it stays on-screen instead of overflowing."
      >
        <button harButton variant="outlined" color="primary" fullWidth>Open in a narrow column</button>
      </har-popover>
    </div>
  `,
})
export class PopoverResponsive {}
