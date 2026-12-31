import { Component } from "@angular/core";
import { HarChip, HarTable } from "@harjs/angular-ui";
import type { TableColumnProps } from "@harjs/angular-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: Status;
};

const people: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", team: "Platform", status: "Active" },
  { id: "2", name: "Alan Turing", role: "Research", team: "Crypto", status: "Active" },
  { id: "3", name: "Grace Hopper", role: "Lead", team: "Compiler", status: "Away" },
  { id: "4", name: "Katherine Johnson", role: "Analyst", team: "Flight", status: "Active" },
  { id: "5", name: "Margaret Hamilton", role: "Engineer", team: "Apollo", status: "On leave" },
  { id: "6", name: "Donald Knuth", role: "Research", team: "Typesetting", status: "Active" },
];

const statusColor: Record<string, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name" },
  { title: "Role", key: "role" },
  { title: "Team", key: "team" },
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
      title="Team"
      description="Open the column menu to sort ascending, descending, or clear."
      [trackBy]="trackBy"
      [data]="people"
      [columns]="columns"
      [config]="{ locale: 'en', isProperties: true, columnManagement: { enabled: false } }"
      [cells]="{ status: cellStatus }"
    />
  `,
})
export class TableSorting {
  readonly people = people;
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly trackBy = (item: Person) => item.id;
}
