import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline variant="outlined" [config]="{ side: 'alternate' }">
      <li harTimelineItem opposite="13 May" title="Placed order" description="Paid by card" indicator="CreditCard"></li>
      <li
        harTimelineItem
        opposite="14 May"
        title="Prepared order"
        description="Packed at the warehouse"
        indicator="Clock"
      ></li>
      <li
        harTimelineItem
        opposite="16 May"
        title="Order delivered"
        description="Left at the front desk"
        indicator="Check"
      ></li>
    </ol>
  `,
})
export class TimelineAlternate {}
