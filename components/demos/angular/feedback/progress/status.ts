import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const bands = [
  { value: 12, label: "0–25" },
  { value: 38, label: "26–50" },
  { value: 63, label: "51–75" },
  { value: 88, label: "76–100" },
];

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      @for (band of bands; track band.value) {
        <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
          <p harParagraph>{{ band.label }} · {{ band.value }}%</p>
          <har-progress [value]="band.value" [config]="{ autoColor: true }" />
        </har-flex>
      }
    </har-flex>
  `,
})
export class ProgressStatus {
  readonly bands = bands;
}
