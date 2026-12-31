import { Component, signal } from "@angular/core";
import { HarChip, HarTable } from "@harjs/angular-ui";
import type { TableColumnProps } from "@harjs/angular-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: Status;
  location: string;
  hours: number;
};

const statusColor: Record<string, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name", config: { sticky: "left", width: 180 } },
  { title: "Role", key: "role", config: { width: 140 } },
  { title: "Team", key: "team", config: { width: 140 } },
  {
    title: "Status",
    key: "status",
    config: { width: 120 },
  },
  { title: "Location", key: "location", config: { width: 180 } },
  { title: "Hours", key: "hours", config: { width: 96, alignContent: "right" } },
];

@Component({
  imports: [HarChip, HarTable],
  template: `
    <ng-template #cellStatus let-item>
      <har-chip [text]="item.status" [color]="statusColor[item.status]" variant="surface" size="sm" />
    </ng-template>
    <ng-template #ghost><har-chip text="Moving row" color="blue" variant="surface" size="sm" /></ng-template>
    <har-table
      title="Priority"
      description="Drag a row to reorder. The grip pins left like the checkbox column."
      [trackBy]="trackBy"
      [data]="people()"
      [columns]="columns"
      reorderable
      (reorder)="people.set($event)"
      [config]="{ locale: 'en', columnManagement: { enabled: false }, dnd: { renderItem: ghost } }"
      [cells]="{ status: cellStatus }"
    />
  `,
})
export class TableDnd {
  readonly people = signal<Person[]>([
    {
      id: "1",
      name: "Ada Lovelace",
      role: "Engineer",
      team: "Platform",
      status: "Active",
      location: "London",
      hours: 36,
    },
    {
      id: "2",
      name: "Alan Turing",
      role: "Research",
      team: "Crypto",
      status: "Active",
      location: "Manchester",
      hours: 32,
    },
    { id: "3", name: "Grace Hopper", role: "Lead", team: "Compiler", status: "Away", location: "New York", hours: 20 },
    {
      id: "4",
      name: "Katherine Johnson",
      role: "Analyst",
      team: "Flight",
      status: "Active",
      location: "West Virginia",
      hours: 40,
    },
    {
      id: "5",
      name: "Margaret Hamilton",
      role: "Engineer",
      team: "Apollo",
      status: "On leave",
      location: "Cambridge",
      hours: 0,
    },
  ]);
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly trackBy = (item: Person) => item.id;
}
