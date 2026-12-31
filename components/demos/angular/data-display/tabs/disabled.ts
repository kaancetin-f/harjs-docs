import { Component } from "@angular/core";
import { HarTabs } from "@harjs/angular-ui";

@Component({
  imports: [HarTabs],
  template: `
    <har-tabs
      name="docs-tabs-disabled"
      [tabs]="[
        { title: 'Overview', content: 'Project overview and status.' },
        { title: 'Activity', content: 'Recent comments and events.', disabled: true },
        { title: 'Settings', content: 'Workspace preferences.' },
      ]"
    />
  `,
})
export class TabsDisabled {}
