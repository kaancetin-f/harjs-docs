import { Component, signal } from "@angular/core";
import { HarFlex, HarPagination, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarPagination, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="180" locale="en"></nav>
      <p harParagraph size="sm" color="gray-600">
        Tab moves through page size, then first, previous, page numbers, next, and last. Enter or Space activates a
        control. The current page uses \`aria-current="page"\`. Disabled first/previous/next/last are skipped.
      </p>
    </har-flex>
  `,
})
export class PaginationKeyboard {
  readonly page = signal(4);
  readonly perPage = signal(10);
}
