import { Component } from "@angular/core";
import { HarBreadcrumb, HarFlex, HarIcon } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb, HarFlex, HarIcon],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)">
      <nav
        harBreadcrumb
        separator=">"
        [items]="[{ label: 'Home', href: '#home' }, { label: 'Products', href: '#products' }, { label: 'Phones' }]"
      ></nav>
      <ng-template #separator><svg harIcon="CaretRight" [size]="12" /></ng-template>
      <nav
        harBreadcrumb
        [items]="[{ label: 'Home', href: '#home' }, { label: 'Products', href: '#products' }, { label: 'Phones' }]"
        [separator]="separator"
      ></nav>
    </har-flex>
  `,
})
export class BreadcrumbSeparator {}
