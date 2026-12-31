import { Component } from "@angular/core";
import { HarFlex, HarSearchField } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSearchField],
  template: `
    <div style="width: 100%; max-width: 360px">
      <har-flex flexDirection="column" alignItems="stretch" gap="var(--space-16)" width="100%">
        <har-search-field size="sm" placeholder="Search resources..." />
        <har-search-field size="md" placeholder="Search resources..." />
        <har-search-field size="lg" placeholder="Search resources..." />
      </har-flex>
    </div>
  `,
})
export class SearchFieldSizes {}
