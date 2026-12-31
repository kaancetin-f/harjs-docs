import { Component, signal } from "@angular/core";
import { HarPagination } from "@harjs/angular-ui";

@Component({
  imports: [HarPagination],
  template: `
    <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="95" locale="en"></nav>
  `,
})
export class PaginationBasic {
  readonly page = signal(1);
  readonly perPage = signal(10);
}
