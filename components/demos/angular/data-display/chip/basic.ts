import { Component } from "@angular/core";
import { HarChip, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarChip, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <har-chip text="Design" color="blue" />
      <har-chip text="API" color="green" variant="filled" />
      <har-chip text="Docs" color="orange" variant="surface" />
      <har-chip text="Review" color="purple" variant="dashed" />
    </har-flex>
  `,
})
export class ChipBasic {}
