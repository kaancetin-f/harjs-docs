import { Component } from "@angular/core";
import { HarBadge, HarFlex, HarIcon } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarFlex, HarIcon],
  template: `
    <ng-template #checkCircleIcon><svg harIcon="CheckCircle" [size]="12" /></ng-template>
    <ng-template #warningIcon><svg harIcon="Warning" [size]="12" /></ng-template>
    <ng-template #xCircleIcon><svg harIcon="XCircle" [size]="12" /></ng-template>
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <har-badge text="Ready" status="success" [icon]="{ element: checkCircleIcon }" />
      <har-badge text="Hold" status="warning" [icon]="{ element: warningIcon, position: 'end' }" />
      <har-badge status="danger" aria-label="Failed" [icon]="{ element: xCircleIcon }" />
    </har-flex>
  `,
})
export class BadgeIcons {}
