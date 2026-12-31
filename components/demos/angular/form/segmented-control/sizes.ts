import { Component } from "@angular/core";
import { HarFlex, HarSegmentedControl } from "@harjs/angular-ui";

const OPTIONS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year", disabled: true },
];

@Component({
  imports: [HarFlex, HarSegmentedControl],
  template: `
    <div style="width: 100%; max-width: 456px">
      <har-flex flexDirection="column" alignItems="stretch" gap="var(--space-16)" width="100%">
        <har-segmented-control aria-label="Period, small" size="sm" [options]="options" />
        <har-segmented-control aria-label="Period, medium" [options]="options" />
      </har-flex>
    </div>
  `,
})
export class SegmentedControlSizes {
  readonly options = OPTIONS;
}
