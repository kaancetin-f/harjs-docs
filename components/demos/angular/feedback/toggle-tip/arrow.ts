import { Component } from "@angular/core";
import { HarButton, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarToggleTip],
  template: `
    <har-toggle-tip content="The arrow points to the button." [config]="{ arrow: true, locale: 'en' }">
      <button harButton variant="outlined" color="gray">Show arrow</button>
    </har-toggle-tip>
  `,
})
export class ToggleTipArrow {}
