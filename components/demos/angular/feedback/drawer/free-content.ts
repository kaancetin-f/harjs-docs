import { Component, signal } from "@angular/core";
import { HarButton, HarDrawer, HarFlex, HarParagraph, HarTitle } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarDrawer, HarFlex, HarParagraph, HarTitle],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Open flush panel</button>
    <har-drawer [(open)]="open" title="Activity" size="md" [config]="{ freeContent: true }">
      <div style="padding: var(--space-20)">
        <har-flex flexDirection="column" gap="var(--space-16)">
          <h1 harTitle size="sm">Today</h1>
          <p harParagraph>Deploy aurora-web to production. Checks passed in 4 minutes.</p>
          <p harParagraph color="gray-500">Padding is yours when \`freeContent\` is on.</p>
        </har-flex>
      </div>
    </har-drawer>
  `,
})
export class DrawerFreeContent {
  readonly open = signal(false);
}
