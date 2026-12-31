import { Component, signal } from "@angular/core";
import { HarDatePicker, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarDatePicker, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 280px)">
      <har-date-picker
        [(value)]="value"
        placeholder="Select date"
        [validation]="value() ? undefined : { text: 'This field is required' }"
      />
    </har-flex>
  `,
})
export class DatePickerValidation {
  readonly value = signal("");
}
