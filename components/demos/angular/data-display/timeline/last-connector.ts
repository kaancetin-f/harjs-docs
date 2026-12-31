import { Component, computed, signal } from "@angular/core";
import { HarButton, HarTimeline, HarTimelineItem } from "@harjs/angular-ui";

const LOGS = [
  "Build finished",
  "Tests passed",
  "Image pushed",
  "Deploy started",
  "Health check passed",
  "Deploy finished",
];

const STEP = 2;

@Component({
  imports: [HarButton, HarTimeline, HarTimelineItem],
  template: `
    <div style="width: 100%">
      <ol harTimeline size="sm" [config]="{ connector: { last: hasMore() } }">
        @for (log of logs.slice(0, count()); track log) {
          <li harTimelineItem [title]="log"></li>
        }
      </ol>
      @if (hasMore()) {
        <button harButton size="sm" variant="outlined" color="gray" (click)="count.set(count() + step)">
          Show more
        </button>
      }
    </div>
  `,
})
export class TimelineLastConnector {
  readonly logs = LOGS;
  readonly step = STEP;
  readonly count = signal(STEP);
  readonly hasMore = computed(() => this.count() < LOGS.length);
}
