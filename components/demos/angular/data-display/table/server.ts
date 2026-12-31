import { Component, computed, signal } from "@angular/core";
import { HarChip, HarTable } from "@harjs/angular-ui";
import type { SearchedParam, Sort, TableColumnProps } from "@harjs/angular-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: Status;
};

type Filters = SearchedParam | null;

const catalog: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", team: "Platform", status: "Active" },
  { id: "2", name: "Alan Turing", role: "Research", team: "Crypto", status: "Active" },
  { id: "3", name: "Grace Hopper", role: "Lead", team: "Compiler", status: "Away" },
  { id: "4", name: "Katherine Johnson", role: "Analyst", team: "Flight", status: "Active" },
  { id: "5", name: "Margaret Hamilton", role: "Engineer", team: "Apollo", status: "On leave" },
  { id: "6", name: "Donald Knuth", role: "Research", team: "Typesetting", status: "Active" },
  { id: "7", name: "Barbara Liskov", role: "Lead", team: "Platform", status: "Active" },
  { id: "8", name: "Hedy Lamarr", role: "Engineer", team: "Crypto", status: "Away" },
  { id: "9", name: "Tim Berners-Lee", role: "Engineer", team: "Platform", status: "Active" },
  { id: "10", name: "Radia Perlman", role: "Analyst", team: "Compiler", status: "Active" },
  { id: "11", name: "Frances Allen", role: "Research", team: "Compiler", status: "On leave" },
  { id: "12", name: "Ken Thompson", role: "Engineer", team: "Platform", status: "Away" },
];

const statusColor: Record<string, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const readFilter = (params: Filters, key: string) => {
  const entry = params?.[key];
  const first = Array.isArray(entry) ? entry[0] : entry;
  return String(first?.value ?? "")
    .trim()
    .toLowerCase();
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name", filterDataType: "string" },
  { title: "Role", key: "role", filterDataType: "string" },
  { title: "Team", key: "team", filterDataType: "string" },
  {
    title: "Status",
    key: "status",
  },
];

@Component({
  imports: [HarChip, HarTable],
  template: `
    <ng-template #cellStatus let-item>
      <har-chip [text]="item.status" [color]="statusColor[item.status]" variant="surface" size="sm" />
    </ng-template>
    <har-table
      title="Directory"
      description="\`isServerSide\` leaves filtering, sorting, and paging to you. Table only emits the query."
      [trackBy]="trackBy"
      [data]="pageItems()"
      [columns]="columns"
      [pagination]="{ totalRecords: filtered().length, perPage: perPage(), currentPage: page(), onChange: handlePage }"
      (searchedParams)="handleSearch($event.params)"
      (sortedParams)="sorts.set($event.params)"
      [config]="{
        locale: 'en',
        isServerSide: true,
        isSearchable: true,
        isProperties: true,
        columnManagement: { enabled: false },
      }"
      [cells]="{ status: cellStatus }"
    />
  `,
})
export class TableServer {
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly page = signal(1);
  readonly perPage = signal(10);
  readonly filters = signal<Filters>(null);
  readonly sorts = signal<Sort<Person>[]>([]);
  // Bir uygulamada bu işi sunucu yapar
  readonly filtered = computed(() => {
    const items = catalog.filter((item) =>
      (["name", "role", "team"] as const).every((key) =>
        item[key].toLowerCase().includes(readFilter(this.filters(), key)),
      ),
    );

    for (const { key, direction } of this.sorts()) {
      if (!direction) continue;
      const order = direction === "asc" ? 1 : -1;
      items.sort((a, b) => order * String(a[key as keyof Person]).localeCompare(String(b[key as keyof Person])));
    }

    return items;
  });
  readonly pageItems = computed(() =>
    this.filtered().slice((this.page() - 1) * this.perPage(), this.page() * this.perPage()),
  );
  readonly trackBy = (item: Person) => item.id;
  readonly handlePage = (nextPage: number, nextPerPage: number) => {
    this.page.set(nextPage);
    this.perPage.set(nextPerPage);
  };

  handleSearch(params: Filters) {
    this.filters.set(params);
    this.page.set(1);
  }
}
