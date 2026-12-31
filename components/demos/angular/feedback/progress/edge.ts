import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
        <p harParagraph>0%</p>
        <har-progress [value]="0" isVisibleValue />
      </har-flex>
      <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
        <p harParagraph>100%</p>
        <har-progress [value]="100" isVisibleValue />
      </har-flex>
    </har-flex>
  `,
})
export class ProgressEdge {}
