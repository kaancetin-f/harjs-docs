import { Component, signal } from "@angular/core";
import { HarDatePicker, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarDatePicker, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 420px)">
      <har-date-picker [(value)]="value" placeholder="Time" [config]="{ isOnlyClock: true }" />
      <har-date-picker
        [(value)]="range"
        multiple
        direction="row"
        placeholder="Time range"
        [config]="{ isOnlyClock: true }"
      />
    </har-flex>
  `,
})
export class DatePickerClockOnly {
  readonly value = signal("");
  readonly range = signal({ start: "", end: "" });
}
