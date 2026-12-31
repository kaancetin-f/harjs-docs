import { Component } from "@angular/core";
import { HarBreadcrumb } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb],
  template: `
    <nav
      harBreadcrumb
      [items]="[{ label: 'Home', href: '#home' }, { label: 'Products', href: '#products' }, { label: 'Electronics' }]"
    ></nav>
  `,
})
export class BreadcrumbBasic {}
