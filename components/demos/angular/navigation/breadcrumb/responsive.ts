import { Component } from "@angular/core";
import { HarBreadcrumb } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb],
  template: `
    <div style="width: 100%; max-width: 16rem">
      <nav
        harBreadcrumb
        [items]="[
          { label: 'Workspace settings and billing', href: '#workspace' },
          { label: 'Access control and SSO', href: '#access' },
          { label: 'Active directory mapping' },
        ]"
      ></nav>
    </div>
  `,
})
export class BreadcrumbResponsive {}
