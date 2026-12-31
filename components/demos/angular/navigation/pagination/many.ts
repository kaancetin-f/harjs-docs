import { Component, signal } from "@angular/core";
import { HarPagination } from "@harjs/angular-ui";

@Component({
  imports: [HarPagination],
  template: `
    <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="250" locale="en"></nav>
  `,
})
export class PaginationMany {
  readonly page = signal(10);
  readonly perPage = signal(10);
}
