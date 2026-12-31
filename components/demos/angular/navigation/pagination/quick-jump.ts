import { Component, signal } from "@angular/core";
import { HarPagination } from "@harjs/angular-ui";

@Component({
  imports: [HarPagination],
  template: `
    <nav
      harPagination
      [(currentPage)]="page"
      [(perPage)]="perPage"
      [totalRecords]="1200"
      locale="en"
      showQuickJumper
    ></nav>
  `,
})
export class PaginationQuickJump {
  readonly page = signal(37);
  readonly perPage = signal(10);
}
