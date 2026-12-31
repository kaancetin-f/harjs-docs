import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline>
      <li harTimelineItem opposite="Nov 1994" [indicator]="1" title="Founded">Three people and a rented room.</li>
      <li harTimelineItem opposite="September 2002" [indicator]="2" title="First office abroad">
        The team grew to forty people.
      </li>
      <li harTimelineItem opposite="Nov 2010" [indicator]="3" title="Going public"></li>
    </ol>
  `,
})
export class TimelineOpposite {}
