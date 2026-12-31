import { Component } from "@angular/core";
import { HarBreadcrumb, HarIcon } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb, HarIcon],
  template: `
    <ng-template #home><svg harIcon="Folder" [size]="14" />Home</ng-template>
    <nav
      harBreadcrumb
      [items]="[{ label: home, href: '#home' }, { label: 'Projects', href: '#projects' }, { label: 'Aurora' }]"
    ></nav>
  `,
})
export class BreadcrumbIcon {}
