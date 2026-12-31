import { Component, signal } from "@angular/core";
import { HarPagination } from "@harjs/angular-ui";

@Component({
  imports: [HarPagination],
  template: `
    <div style="max-width: 22rem">
      <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="400" locale="en"></nav>
    </div>
  `,
})
export class PaginationResponsive {
  readonly page = signal(6);
  readonly perPage = signal(10);
}
