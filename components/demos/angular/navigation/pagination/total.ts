import { Component, signal } from "@angular/core";
import { HarPagination } from "@harjs/angular-ui";

@Component({
  imports: [HarPagination],
  template: `
    <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="250" locale="en" showTotal></nav>
  `,
})
export class PaginationTotal {
  readonly page = signal(3);
  readonly perPage = signal(10);
}
