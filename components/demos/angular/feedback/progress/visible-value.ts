import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-24)" width="100%">
      <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
        <p harParagraph>Hidden until hover</p>
        <har-progress [value]="72" />
      </har-flex>
      <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
        <p harParagraph>Pinned label</p>
        <har-progress [value]="72" isVisibleValue />
      </har-flex>
    </har-flex>
  `,
})
export class ProgressVisibleValue {}
