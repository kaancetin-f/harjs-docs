import { Component } from "@angular/core";
import { HarDatePicker, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarDatePicker, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 280px)">
      <har-date-picker placeholder="Disabled" value="" disabled />
      <har-date-picker
        multiple
        direction="row"
        placeholder="Disabled range"
        [value]="{ start: '', end: '' }"
        disabled
      />
    </har-flex>
  `,
})
export class DatePickerDisabled {}
