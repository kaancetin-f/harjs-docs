import { Component, signal } from "@angular/core";
import { HarDatePicker, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarDatePicker, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 280px)">
      <har-date-picker [(value)]="value" placeholder="Select date" />
    </har-flex>
  `,
})
export class DatePickerBasic {
  readonly value = signal("");
}
