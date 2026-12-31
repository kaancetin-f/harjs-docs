import { Component } from "@angular/core";
import { HarBreadcrumb, HarChip } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb, HarChip],
  template: `
    <ng-template #products>Products<har-chip text="12" color="blue" size="xs" /></ng-template>
    <nav
      harBreadcrumb
      [items]="[{ label: 'Home', href: '#home' }, { label: products, href: '#products' }, { label: 'Cameras' }]"
    ></nav>
  `,
})
export class BreadcrumbCustom {}
