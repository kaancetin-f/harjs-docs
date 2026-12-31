import { Component } from "@angular/core";
import { HarDivider, HarFlex } from "@harjs/angular-ui";

const aligns = ["start", "center", "end"] as const;

@Component({
  imports: [HarDivider, HarFlex],
  template: `
    <har-flex flexDirection="column" width="100%">
      @for (align of aligns; track align) {
        <har-divider [align]="align">{{ align }}</har-divider>
      }
    </har-flex>
  `,
})
export class DividerLabel {
  readonly aligns = aligns;
}
