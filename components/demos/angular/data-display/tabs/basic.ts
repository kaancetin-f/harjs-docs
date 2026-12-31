import { Component } from "@angular/core";
import { HarTabs } from "@harjs/angular-ui";

@Component({
  imports: [HarTabs],
  template: `
    <har-tabs
      name="docs-tabs-basic"
      [tabs]="[
        { title: 'Overview', content: 'Project overview and status.' },
        { title: 'Activity', content: 'Recent comments and events.' },
        { title: 'Settings', content: 'Workspace preferences.' },
      ]"
    />
  `,
})
export class TabsBasic {}
