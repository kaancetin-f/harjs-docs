import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

const EVENTS = [
  { id: 1, from: "customer", title: "Customer wrote", text: "The invoice total looks wrong." },
  { id: 2, from: "support", title: "Support replied", text: "We are checking it now." },
  { id: 3, from: "support", title: "Support sent a file", text: "invoice-corrected.pdf" },
  { id: 4, from: "customer", title: "Customer closed the ticket", text: "Thanks, that is right." },
];

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline [config]="{ side: 'alternate' }">
      @for (event of events; track event.id) {
        <li
          harTimelineItem
          [title]="event.title"
          [description]="event.text"
          [color]="event.from === 'customer' ? 'gray' : 'primary'"
          [config]="{ side: event.from === 'customer' ? 'start' : 'end' }"
        ></li>
      }
    </ol>
  `,
})
export class TimelineItemSide {
  readonly events = EVENTS;
}
