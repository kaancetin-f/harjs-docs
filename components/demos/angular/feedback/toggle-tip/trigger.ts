import { Component } from "@angular/core";
import { HarButton, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarToggleTip],
  template: `
    <har-toggle-tip content="Exports are ready within a few minutes." [config]="{ locale: 'en' }">
      <button harButton variant="outlined" color="gray">How long does it take?</button>
    </har-toggle-tip>
  `,
})
export class ToggleTipTrigger {}
