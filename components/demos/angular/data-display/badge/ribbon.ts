import { Component } from "@angular/core";
import { HarBadgeRibbon, HarCard, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarBadgeRibbon, HarCard, HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-badge-ribbon text="Hippies">
        <har-card title="Pushes open the window"><p harParagraph>And raises the spyglass.</p></har-card>
      </har-badge-ribbon>
      <har-badge-ribbon text="Hippies" status="information">
        <har-card title="Pushes open the window"><p harParagraph>And raises the spyglass.</p></har-card>
      </har-badge-ribbon>
      <har-badge-ribbon text="Hippies" status="success" placement="start">
        <har-card title="Pushes open the window"><p harParagraph>And raises the spyglass.</p></har-card>
      </har-badge-ribbon>
    </har-flex>
  `,
})
export class BadgeRibbon {}
