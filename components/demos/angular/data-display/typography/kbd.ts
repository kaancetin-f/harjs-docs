import { Component } from "@angular/core";
import { HarFlex, HarKbd } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarKbd],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      <kbd harKbd>⌘</kbd>
      <kbd harKbd>K</kbd>
      <kbd harKbd>Shift</kbd>
      <kbd harKbd>Esc</kbd>
    </har-flex>
  `,
})
export class TypographyKbd {}
