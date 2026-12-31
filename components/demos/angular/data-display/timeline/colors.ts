import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline color="gray" variant="surface">
      <li harTimelineItem color="green" title="Tests passed" description="09:12" indicator="Check"></li>
      <li harTimelineItem color="red" title="Deploy failed" description="09:20" indicator="X"></li>
      <li harTimelineItem color="blue" title="Deploy restarted" description="09:41" indicator="Upload"></li>
      <li harTimelineItem title="Waiting for approval" description="Uses the Timeline color" indicator="Clock"></li>
    </ol>
  `,
})
export class TimelineColors {}
