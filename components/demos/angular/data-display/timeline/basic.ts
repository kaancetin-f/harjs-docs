import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline>
      <li harTimelineItem title="Order confirmed" description="13 May 2026" indicator="Check"></li>
      <li harTimelineItem title="Product shipped" description="15 May 2026" indicator="Upload">
        We shipped your product via FedEx. It should arrive within 3–5 business days.
      </li>
      <li harTimelineItem title="Order delivered" description="20 May 2026, 10:30" indicator="Inbox-Fill"></li>
    </ol>
  `,
})
export class TimelineBasic {}
