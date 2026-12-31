import { Component } from "@angular/core";
import { HarBreadcrumb } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb],
  template: `
    <nav
      harBreadcrumb
      [items]="[
        { label: 'Dashboard', href: '#dashboard' },
        { label: 'Projects', href: '#projects' },
        { label: 'Project A', href: '#project-a' },
        { label: 'Settings' },
      ]"
    ></nav>
  `,
})
export class BreadcrumbRealWorld {}
