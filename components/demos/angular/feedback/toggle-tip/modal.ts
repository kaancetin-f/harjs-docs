import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarModal, HarParagraph, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarModal, HarParagraph, HarToggleTip],
  template: `
    <button harButton variant="outlined" color="gray" (click)="open.set(true)">Open modal</button>
    <har-modal [(open)]="open" title="Delete workspace" size="sm">
      <har-flex alignItems="center" gap="var(--space-4)">
        <p harParagraph size="sm">Backups are kept for 30 days.</p>
        <har-toggle-tip size="xs" content="Contact support to restore a backup." [config]="{ locale: 'en' }" />
      </har-flex>
    </har-modal>
  `,
})
export class ToggleTipModal {
  readonly open = signal(false);
}
