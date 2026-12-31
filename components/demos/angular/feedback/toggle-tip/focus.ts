import { Component } from "@angular/core";
import { HarButton, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarToggleTip],
  template: `
    <har-toggle-tip content="Focus stays on the button." [config]="{ focus: { auto: false }, locale: 'en' }">
      <button harButton variant="outlined" color="gray">Keep focus here</button>
    </har-toggle-tip>
  `,
})
export class ToggleTipFocus {}
