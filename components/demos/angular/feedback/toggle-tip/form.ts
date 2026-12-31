import { Component } from "@angular/core";
import { HarFlex, HarInput, HarParagraph, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarInput, HarParagraph, HarToggleTip],
  template: `
    <har-flex flexDirection="column" gap="var(--space-4)" width="22rem">
      <har-flex alignItems="center" gap="var(--space-4)">
        <p harParagraph size="sm">Workspace slug</p>
        <har-toggle-tip
          size="xs"
          content="Lowercase letters, numbers and hyphens. Used in the public URL."
          [config]="{ direction: 'right', texts: { trigger: 'About workspace slug' }, locale: 'en' }"
        />
      </har-flex>
      <har-input placeholder="my-workspace" aria-label="Workspace slug" />
    </har-flex>
  `,
})
export class ToggleTipForm {}
