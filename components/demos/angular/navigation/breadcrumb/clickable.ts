import { Component } from "@angular/core";
import { HarBreadcrumb } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb],
  template: `
    <nav
      harBreadcrumb
      [items]="[
        { label: 'Home', href: '#home' },
        { label: 'Catalog', href: '#catalog' },
        { label: 'Audio', href: '#audio' },
        { label: 'Headphones' },
      ]"
    ></nav>
  `,
})
export class BreadcrumbClickable {}
