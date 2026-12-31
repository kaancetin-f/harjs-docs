import { Component, computed, signal } from "@angular/core";
import { HarButton, HarFlex, HarInput, HarPagination, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarInput, HarPagination, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)">
      <har-flex gap="var(--space-8)" flexWrap="wrap">
        @for (count of [10, 100, 1000]; track count) {
          <button harButton variant="outlined" color="gray" size="sm" (click)="total.set(count)">
            {{ count }} records
          </button>
        }
      </har-flex>
      <har-input type="number" size="sm" [value]="totalText()" (valueChange)="handleTotal($event)" />
      <nav
        harPagination
        [(currentPage)]="page"
        [(perPage)]="perPage"
        [totalRecords]="total()"
        locale="en"
        showQuickJumper
      ></nav>
      <p harParagraph size="sm" color="gray-600">
        Page {{ page() }} · {{ perPage() }} per page · {{ total() }} records
      </p>
    </har-flex>
  `,
})
export class PaginationPlayground {
  readonly page = signal(1);
  readonly perPage = signal(10);
  readonly total = signal(250);
  readonly totalText = computed(() => String(this.total()));

  handleTotal(value: string) {
    const next = Number(value);
    this.total.set(Number.isFinite(next) && next >= 0 ? next : 0);
    this.page.set(1);
  }
}
