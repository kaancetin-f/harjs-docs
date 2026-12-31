import { Component } from "@angular/core";
import { HarButton, HarChip, HarFlex, HarPaper, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarChip, HarFlex, HarPaper, HarParagraph],
  template: `
    <ng-template #action><button harButton color="primary" size="sm">Invite</button></ng-template>
    <section harPaper title="Workspace access" [action]="action">
      <har-flex flexDirection="column" gap="var(--space-12)">
        <p harParagraph>12 members can edit. 3 guests have read-only access to the design files.</p>
        <har-flex flexWrap="wrap" gap="var(--space-8)">
          <har-chip text="Owners · 2" color="blue" variant="surface" size="sm" />
          <har-chip text="Editors · 10" color="gray" variant="outlined" size="sm" />
          <har-chip text="Guests · 3" color="gray" variant="borderless" size="sm" />
        </har-flex>
      </har-flex>
    </section>
  `,
})
export class PaperActions {}
