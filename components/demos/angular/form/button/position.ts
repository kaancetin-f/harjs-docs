import { Component } from "@angular/core";
import { HarButton } from "@harjs/angular-ui";

@Component({
  imports: [HarButton],
  template: `
    <div class="preview-position">
      <button harButton color="primary" size="sm" [position]="{ type: 'absolute', inset: ['top', 'left'] }">top left</button>
      <button harButton color="primary" size="sm" [position]="{ type: 'absolute', inset: ['top', 'right'] }">top right</button>
      <button harButton color="primary" size="sm" [position]="{ type: 'absolute', inset: ['bottom', 'left'] }">bottom left</button>
      <button harButton color="primary" size="sm" [position]="{ type: 'absolute', inset: ['bottom', 'right'] }">bottom right</button>
      <span class="preview-position-hint">relative container</span>
    </div>
  `,
})
export class ButtonPosition {}
