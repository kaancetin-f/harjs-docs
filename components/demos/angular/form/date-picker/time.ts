import { Component, signal } from "@angular/core";
import { HarDatePicker, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarDatePicker, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 280px)">
      <har-date-picker [(value)]="value" placeholder="Date and time" [config]="{ isClock: true }" />
    </har-flex>
  `,
})
export class DatePickerTime {
  readonly value = signal("");
}
