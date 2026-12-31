import { Component, signal } from "@angular/core";
import { HarPagination } from "@harjs/angular-ui";

@Component({
  imports: [HarPagination],
  template: `
    <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="0" locale="en"></nav>
  `,
})
export class PaginationEmpty {
  readonly page = signal(1);
  readonly perPage = signal(10);
}
