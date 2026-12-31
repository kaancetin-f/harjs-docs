import { Component } from "@angular/core";
import { HarBreadcrumb, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb, HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <nav
        harBreadcrumb
        [maxItems]="4"
        [items]="[
          { label: 'Home', href: '#home' },
          { label: 'Products', href: '#products' },
          { label: 'Electronics', href: '#electronics' },
          { label: 'Mobile', href: '#mobile' },
          { label: 'Smartphones', href: '#smartphones' },
          { label: 'Apple', href: '#apple' },
          { label: 'iPhone 15 Pro' },
        ]"
      ></nav>
      <p harParagraph size="sm" color="gray-600">
        The ellipsis opens a menu of hidden pages. Pick a crumb to jump without expanding the trail.
      </p>
    </har-flex>
  `,
})
export class BreadcrumbLong {}
