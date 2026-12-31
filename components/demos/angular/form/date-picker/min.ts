import { Component, signal } from "@angular/core";
import { HarDatePicker, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarDatePicker, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-32)" width="min(100%, 420px)">
      <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
        <har-date-picker [(value)]="start" placeholder="Start date" />
        <har-date-picker [(value)]="end" placeholder="End date" [min]="start()" />
      </har-flex>
      <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
        <har-date-picker [(value)]="startTime" placeholder="Start date and time" [config]="{ isClock: true }" />
        <har-date-picker
          [(value)]="endTime"
          placeholder="End date and time"
          [min]="startTime()"
          [config]="{ isClock: true }"
        />
      </har-flex>
    </har-flex>
  `,
})
export class DatePickerMin {
  readonly start = signal("");
  readonly end = signal("");
  readonly startTime = signal("");
  readonly endTime = signal("");
}
