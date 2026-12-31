import { Component } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarPopover } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarPopover],
  template: `
    <ng-template #content>
      <har-flex flexDirection="column" gap="var(--space-8)">
        <p harParagraph size="sm">Design — Lina Park</p>
        <p harParagraph size="sm">API — Mateo Ruiz</p>
        <p harParagraph size="sm">Docs — Sam Okonkwo</p>
      </har-flex>
    </ng-template>
    <har-popover title="Owners" [content]="content">
      <button harButton variant="outlined" color="primary">View owners</button>
    </har-popover>
  `,
})
export class PopoverContent {}
