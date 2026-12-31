import { Component, signal } from "@angular/core";
import { HarButton, HarDrawer, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarDrawer, HarFlex, HarParagraph],
  template: `
    <button harButton variant="outlined" color="red" (click)="open.set(true)">Open locked overlay</button>
    <har-drawer [(open)]="open" title="Confirm before leaving" size="md" disableCloseOnBackdrop disableCloseOnEsc>
      <har-flex flexDirection="column" gap="var(--space-16)">
        <p harParagraph>Backdrop click and Escape are off. Use the close control in the header.</p>
        <button harButton color="primary" (click)="open.set(false)">Done</button>
      </har-flex>
    </har-drawer>
  `,
})
export class DrawerClose {
  readonly open = signal(false);
}
