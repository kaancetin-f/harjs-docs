import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline size="lg" variant="surface" [border]="{ radius: '8' }">
      <li harTimelineItem title="Draft written" description="Monday" indicator="Document"></li>
      <li harTimelineItem title="In review" description="Wednesday" indicator="Eye"></li>
    </ol>
  `,
})
export class TimelineRadius {}
