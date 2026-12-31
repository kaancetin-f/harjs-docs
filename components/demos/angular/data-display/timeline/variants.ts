import { Component } from "@angular/core";
import { HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

const VARIANTS = ["filled", "surface", "outlined", "borderless"] as const;

@Component({
  imports: [HarTimeline, HarTimelineItem],
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
      @for (variant of variants; track variant) {
        <ol harTimeline [variant]="variant">
          <li harTimelineItem [title]="variant" description="With an icon" indicator="Add"></li>
          <li harTimelineItem [indicator]="2" [title]="variant" description="With a number"></li>
          <li harTimelineItem [title]="variant" description="With the default dot"></li>
        </ol>
      }
    </div>
  `,
})
export class TimelineVariants {
  readonly variants = VARIANTS;
}
