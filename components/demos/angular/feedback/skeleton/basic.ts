import { Component } from "@angular/core";
import { HarFlex, HarSkeleton } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSkeleton],
  template: `
    <har-flex alignItems="center" gap="var(--space-24)">
      <har-skeleton shape="line" />
      <har-skeleton shape="circle" />
      <har-skeleton shape="block" />
    </har-flex>
  `,
})
export class SkeletonBasic {}
