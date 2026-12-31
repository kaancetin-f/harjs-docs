import { Component } from "@angular/core";
import { HarDivider, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarDivider, HarFlex, HarParagraph],
  template: `
    <har-flex alignItems="stretch" height="7rem" width="100%">
      <har-flex flexDirection="column" justifyContent="center" [flexGrow]="1" gap="var(--space-4)">
        <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200))">Inbox</span>
        <p harParagraph size="sm" color="gray-500">12 open</p>
      </har-flex>
      <har-divider orientation="vertical" />
      <har-flex flexDirection="column" justifyContent="center" [flexGrow]="1" gap="var(--space-4)">
        <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200))">Sent</span>
        <p harParagraph size="sm" color="gray-500">4 today</p>
      </har-flex>
      <har-divider orientation="vertical">or</har-divider>
      <har-flex flexDirection="column" justifyContent="center" [flexGrow]="1" gap="var(--space-4)">
        <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200))">Archive</span>
        <p harParagraph size="sm" color="gray-500">128 kept</p>
      </har-flex>
    </har-flex>
  `,
})
export class DividerVertical {}
