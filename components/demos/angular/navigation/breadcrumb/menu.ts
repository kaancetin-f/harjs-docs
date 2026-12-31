import { Component } from "@angular/core";
import { HarBreadcrumb } from "@harjs/angular-ui";

const items = [
  { label: "Home", href: "#home" },
  {
    label: "Projects",
    href: "#projects",
    menu: [
      { label: "Aurora", href: "#aurora" },
      { label: "Northwind", href: "#northwind" },
      { label: "Helios", href: "#helios" },
    ],
  },
  { label: "Settings" },
];

@Component({
  imports: [HarBreadcrumb],
  template: `<nav harBreadcrumb [items]="items"></nav>`,
})
export class BreadcrumbMenu {
  readonly items = items;
}
