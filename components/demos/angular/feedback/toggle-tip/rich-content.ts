import { Component } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarTitle, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarTitle, HarToggleTip],
  template: `
    <ng-template #content>
      <har-flex flexDirection="column" alignItems="flex-start" gap="var(--space-8)">
        <h1 harTitle size="xs">Storage limit</h1>
        <p harParagraph size="sm">Your plan includes 10 GB. Files in the trash count towards it.</p>
        <button harButton size="xs" variant="outlined" color="gray">Empty trash</button>
      </har-flex>
    </ng-template>
    <har-toggle-tip aria-label="Storage limit" [config]="{ arrow: true, locale: 'en' }" [content]="content">
      <button harButton variant="outlined" color="gray">8.4 GB used</button>
    </har-toggle-tip>
  `,
})
export class ToggleTipRichContent {}
