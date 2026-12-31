import { Component } from "@angular/core";
import { HarDivider, HarFlex } from "@harjs/angular-ui";

const variants = ["fade", "solid", "dashed"] as const;

@Component({
  imports: [HarDivider, HarFlex],
  template: `
    <har-flex flexDirection="column" width="100%">
      @for (variant of variants; track variant) {
        <har-divider [variant]="variant">{{ variant }}</har-divider>
      }
    </har-flex>
  `,
})
export class DividerVariants {
  readonly variants = variants;
}
