import { Component } from "@angular/core";
import { HarCheckboxCard, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckboxCard, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="min(100%, 420px)">
      <har-checkbox-card
        title="Vertical"
        description="Title and description stack in a column."
        orientation="vertical"
        [checked]="true"
      />
      <har-checkbox-card
        title="Horizontal"
        description="Title and description sit in a row."
        orientation="horizontal"
      />
    </har-flex>
  `,
})
export class CheckboxCardOrientation {}
