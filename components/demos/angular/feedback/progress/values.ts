import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const values = [0, 25, 50, 75, 100];

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      @for (value of values; track value) {
        <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
          <p harParagraph>{{ value }}%</p>
          <har-progress [value]="value" />
        </har-flex>
      }
    </har-flex>
  `,
})
export class ProgressValues {
  readonly values = values;
}
