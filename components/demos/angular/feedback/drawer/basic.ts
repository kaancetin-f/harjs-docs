import { Component, signal } from "@angular/core";
import { HarButton, HarDrawer, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarDrawer, HarFlex, HarParagraph],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Open drawer</button>
    <har-drawer [(open)]="open" title="Release notes" size="md">
      <har-flex flexDirection="column" gap="var(--space-12)">
        <p harParagraph>
          Sprint 24 is on track. Design is signed off, the API review is in progress, and docs are catching up.
        </p>
        <p harParagraph color="gray-500">Updated 2 hours ago.</p>
      </har-flex>
    </har-drawer>
  `,
})
export class DrawerBasic {
  readonly open = signal(false);
}
