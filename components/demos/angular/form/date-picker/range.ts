import { Component, signal } from "@angular/core";
import { HarDatePicker, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarDatePicker, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 420px)">
      <har-date-picker [(value)]="row" multiple direction="row" placeholder="Horizontal" />
      <har-date-picker [(value)]="column" multiple direction="column" placeholder="Vertical" />
      <har-date-picker
        [(value)]="withTime"
        multiple
        direction="row"
        placeholder="Date and time range"
        [config]="{ isClock: true }"
      />
    </har-flex>
  `,
})
export class DatePickerRange {
  readonly row = signal({ start: "", end: "" });
  readonly column = signal({ start: "", end: "" });
  readonly withTime = signal({ start: "", end: "" });
}
