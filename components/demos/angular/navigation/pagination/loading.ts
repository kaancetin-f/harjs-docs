import { Component, signal } from "@angular/core";
import { HarFlex, HarPagination, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarPagination, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-8)">
      <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="250" locale="en" loading></nav>
      <p harParagraph size="sm" color="gray-600">
        \`loading\` disables every control and keeps the layout. The current page stays visible.
      </p>
    </har-flex>
  `,
})
export class PaginationLoading {
  readonly page = signal(4);
  readonly perPage = signal(10);
}
