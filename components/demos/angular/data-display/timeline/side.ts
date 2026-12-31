import { Component, signal } from "@angular/core";
import { HarSegmentedControl, HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

const SIDES = [
  { value: "end", label: "End" },
  { value: "start", label: "Start" },
];

@Component({
  imports: [HarSegmentedControl, HarTimeline, HarTimelineItem],
  template: `
    <div style="display: grid; gap: 24px; width: 100%">
      <har-segmented-control [(value)]="side" aria-label="Content side" [options]="sides" style="max-width: 240px" />
      <ol harTimeline [config]="{ side: side() === 'start' ? 'start' : 'end' }">
        <li harTimelineItem opposite="09:00" title="Doors open" description="Coffee in the lobby"></li>
        <li harTimelineItem opposite="10:00" title="Opening talk" description="Main stage"></li>
        <li harTimelineItem opposite="12:30" title="Lunch" description="Second floor"></li>
      </ol>
    </div>
  `,
})
export class TimelineSide {
  readonly sides = SIDES;
  readonly side = signal("start");
}
