import { Component } from "@angular/core";
import { HarButton, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarToggleTip],
  template: `
    <har-toggle-tip content="Escape does not close this one." [config]="{ close: { escape: false }, locale: 'en' }">
      <button harButton variant="outlined" color="gray">Stays open on Escape</button>
    </har-toggle-tip>
  `,
})
export class ToggleTipCloseOnEscape {}
