import { Component, signal } from "@angular/core";
import { HarSegmentedControl } from "@harjs/angular-ui";

const OPTIONS = ["Day", "Week", "Month"].map((label) => ({ value: label.toLowerCase(), label }));

@Component({
  imports: [HarSegmentedControl],
  template: `
    <har-segmented-control
      [(value)]="period"
      aria-label="Reporting period"
      [options]="options"
      style="width: 100%; max-width: 456px"
    />
  `,
})
export class SegmentedControlBasic {
  readonly options = OPTIONS;
  readonly period = signal("week");
}
