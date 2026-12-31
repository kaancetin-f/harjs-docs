import { Component } from "@angular/core";
import { HarFlex, HarSkeleton } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSkeleton],
  template: `
    <div aria-busy="true" style="width: 100%; max-width: 360px">
      <har-flex alignItems="center" gap="var(--space-12)" width="100%">
        <har-skeleton shape="circle" [width]="40" />
        <har-flex flexDirection="column" alignItems="stretch" gap="var(--space-8)" [flex]="1">
          <har-skeleton shape="line" width="60%" />
          <har-skeleton shape="line" width="100%" />
        </har-flex>
      </har-flex>
    </div>
  `,
})
export class SkeletonComposition {}
