import { Component } from "@angular/core";
import { HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarToggleTip],
  template: `
    <har-toggle-tip
      content="Only workspace admins can change this setting."
      [config]="{
        icon: 'Information-Circle-Fill',
        texts: { trigger: 'Who can change this?' },
        locale: 'en',
      }"
    />
  `,
})
export class ToggleTipIcon {}
