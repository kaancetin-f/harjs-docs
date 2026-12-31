import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const values = [12, 38, 63, 88];

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-24)" width="100%">
      <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
        <p harParagraph>Default inference</p>
        @for (value of values; track value) {
          <har-progress [value]="value" isVisibleValue [config]="{ autoColor: true }" />
        }
      </har-flex>
      <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
        <p harParagraph>Reversed inference</p>
        @for (value of values; track value) {
          <har-progress [value]="value" reverse isVisibleValue [config]="{ autoColor: true }" />
        }
      </har-flex>
    </har-flex>
  `,
})
export class ProgressReverse {
  readonly values = values;
}
