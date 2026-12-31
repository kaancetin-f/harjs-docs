import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

const SIZES = ["sm", "md", "lg", "xl"] as const;

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
      @for (size of sizes; track size) {
        <ol harTimeline [size]="size">
          <li
            harTimelineItem
            [title]="'Created (' + size + ')'"
            description="Sage opened the project"
            indicator="Add"
          ></li>
          <li harTimelineItem title="Completed" description="Sage closed the project" indicator="Check"></li>
        </ol>
      }
    </div>
  `,
})
export class TimelineSizes {
  readonly sizes = SIZES;
}
