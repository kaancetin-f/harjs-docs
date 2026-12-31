import { Component } from "@angular/core";
import { HarWizard } from "@harjs/angular-ui";

@Component({
  imports: [HarWizard],
  template: `
    <div style="height: 16rem">
      <har-wizard name="docs-wizard-empty" title="Empty flow" [steps]="[]" [config]="{ locale: 'en' }" />
    </div>
  `,
})
export class WizardEmpty {}
