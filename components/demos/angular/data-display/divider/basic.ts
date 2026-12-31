import { Component } from "@angular/core";
import { HarDivider, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarDivider, HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" width="100%">
      <p harParagraph>Drafts sit above the fold until they are ready to ship.</p>
      <har-divider />
      <p harParagraph>Published notes land here after review.</p>
      <har-divider>or</har-divider>
      <p harParagraph>Archive anything that should leave the active list.</p>
    </har-flex>
  `,
})
export class DividerBasic {}
