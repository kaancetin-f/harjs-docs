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

const names = [
  "Ada Lovelace",
  "Alan Turing",
  "Grace Hopper",
  "Katherine Johnson",
  "Margaret Hamilton",
  "Donald Knuth",
  "Barbara Liskov",
  "Edsger Dijkstra",
  "John von Neumann",
  "Claude Shannon",
  "Hedy Lamarr",
  "Tim Berners-Lee",
  "Radia Perlman",
  "Frances Allen",
  "Dennis Ritchie",
  "Ken Thompson",
  "Jean Bartik",
  "Mary Jackson",
];

const roles = ["Engineer", "Lead", "Analyst", "Research"];

const teams = ["Platform", "Crypto", "Compiler", "Flight", "Apollo"];

const statuses: Status[] = ["Active", "Active", "Away", "On leave"];

const people: Person[] = names.map((name, index) => ({
  id: String(index + 1),
  name,
  role: roles[index % roles.length],
  team: teams[index % teams.length],
  status: statuses[index % statuses.length],
}));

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
      title="Directory"
      description="Client-side paging. Table slices \`data\` with \`perPage\`."
      [trackBy]="trackBy"
      [data]="people"
      [columns]="columns"
      [pagination]="{ totalRecords: people.length, perPage: 10 }"
      [config]="{ locale: 'en', columnManagement: { enabled: false } }"
      [cells]="{ status: cellStatus }"
    />
  `,
})
export class TablePagination {
  readonly people = people;
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly trackBy = (item: Person) => item.id;
}
