import { Component } from "@angular/core";
import { HarButton, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarToggleTip],
  template: `
    <har-toggle-tip
      content="Click the button again or press Escape to close."
      [config]="{ close: { outside: false }, locale: 'en' }"
    >
      <button harButton variant="outlined" color="gray">Stays open on outside click</button>
    </har-toggle-tip>
  `,
})
export class ToggleTipCloseOnOutside {}
