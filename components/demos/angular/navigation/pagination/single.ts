import { Component, signal } from "@angular/core";
import { HarPagination } from "@harjs/angular-ui";

@Component({
  imports: [HarPagination],
  template: `
    <nav harPagination [(currentPage)]="page" [(perPage)]="perPage" [totalRecords]="8" locale="en"></nav>
  `,
})
export class PaginationSingle {
  readonly page = signal(1);
  readonly perPage = signal(10);
}
