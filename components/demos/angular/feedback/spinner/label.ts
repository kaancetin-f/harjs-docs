import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarSpinner } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarParagraph, HarSpinner],
  template: `
    <har-flex alignItems="center" gap="var(--space-8)">
      <har-spinner size="sm" label="Checking the pipeline." />
      <p harParagraph>Checking the pipeline.</p>
    </har-flex>
  `,
})
export class SpinnerLabel {}
