import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline [config]="{ connector: { type: 'dashed' } }">
      <li
        harTimelineItem
        title="Contract signed"
        description="This item sets its own solid line"
        [config]="{ connector: { type: 'solid' } }"
        indicator="Check"
      ></li>
      <li harTimelineItem title="Kick-off" description="Planned for Monday" indicator="Clock"></li>
      <li harTimelineItem color="gray" title="First delivery" description="Date to be decided"></li>
    </ol>
  `,
})
export class TimelineConnector {}
