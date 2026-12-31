import { Component, signal } from "@angular/core";
import { HarBreadcrumb, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarBreadcrumb, HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <nav harBreadcrumb [items]="items"></nav>
      <p harParagraph size="sm" color="gray-600">Last activated ancestor: {{ activated() }}</p>
    </har-flex>
  `,
})
export class BreadcrumbAction {
  readonly activated = signal("none yet");
  readonly items = [
    { label: "Dashboard", onClick: () => this.activated.set("Dashboard") },
    { label: "Projects", onClick: () => this.activated.set("Projects") },
    { label: "Project A", onClick: () => this.activated.set("Project A") },
    { label: "Settings" },
  ];
}
