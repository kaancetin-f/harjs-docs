import { Component, signal } from "@angular/core";
import { HarFlex, HarPagination, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarPagination, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-8)">
      <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="80" locale="en"></nav>
      <p harParagraph size="sm" color="gray-600">
        Options are 5, 10, 15, 50, 75, 100, and All. Changing size returns to page 1.
      </p>
    </har-flex>
  `,
})
export class PaginationPageSize {
  readonly page = signal(1);
  readonly perPage = signal(5);
}
