import { Component } from "@angular/core";
import { HarFlex, HarProgress } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarProgress],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-20)">
      <har-progress type="circle" [value]="0" isVisibleValue />
      <har-progress type="circle" [value]="36" isVisibleValue />
      <har-progress type="circle" [value]="72" isVisibleValue />
      <har-progress type="circle" [value]="100" isVisibleValue />
    </har-flex>
  `,
})
export class ProgressCircle {}
