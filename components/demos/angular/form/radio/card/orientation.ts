import { Component } from "@angular/core";
import { HarFlex, HarRadioCard } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarRadioCard],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 420px)">
      <har-radio-card
        title="Vertical"
        description="Title and description stack in a column."
        orientation="vertical"
        [selected]="true"
      />
      <har-radio-card title="Horizontal" description="Title and description sit in a row." orientation="horizontal" />
    </har-flex>
  `,
})
export class RadioCardOrientation {}
