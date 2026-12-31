import { Component } from "@angular/core";
import { HarChip, HarFlex, HarTable } from "@harjs/angular-ui";
import type { TableColumnProps } from "@harjs/angular-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: Status;
  hours: number;
};

const people: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", team: "Platform", status: "Active", hours: 36 },
  { id: "2", name: "Alan Turing", role: "Research", team: "Crypto", status: "Active", hours: 32 },
  { id: "3", name: "Grace Hopper", role: "Lead", team: "Compiler", status: "Away", hours: 20 },
  { id: "4", name: "Katherine Johnson", role: "Analyst", team: "Flight", status: "Active", hours: 40 },
];

const statusColor: Record<string, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const BADGE =
  "display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; width: 1.75rem; height: 1.75rem; border-radius: 999px; background: light-dark(var(--blue-100), var(--blue-900)); color: light-dark(var(--blue-700), var(--blue-300)); font-size: 0.625rem; font-weight: 700; letter-spacing: 0.02em";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const columns: TableColumnProps<Person>[] = [
  {
    title: "Name",
    key: "name",
  },
  { title: "Team", key: "team" },
  {
    title: "Status",
    key: "status",
  },
  {
    title: "Hours",
    key: "hours",
    config: { alignContent: "right", width: 88 },
  },
];

@Component({
  imports: [HarChip, HarFlex, HarTable],
  template: `
    <ng-template #cellName let-item>
      <har-flex alignItems="center" gap="var(--space-8)">
        <span [style]="badge">{{ initials(item.name) }}</span>
        <span>{{ item.name }}</span>
      </har-flex>
    </ng-template>
    <ng-template #cellStatus let-item>
      <har-chip [text]="item.status" [color]="statusColor[item.status]" variant="surface" size="sm" />
    </ng-template>
    <ng-template #cellHours let-item>
      <span style="font-variant-numeric: tabular-nums">{{ item.hours }}h</span>
    </ng-template>
    <har-table
      title="Capacity"
      description="The \`cells\` templates own the cells. Alignment and width live on \`config\`."
      [trackBy]="trackBy"
      [data]="people"
      [columns]="columns"
      [config]="{ locale: 'en', columnManagement: { enabled: false } }"
      [cells]="{ name: cellName, status: cellStatus, hours: cellHours }"
    />
  `,
})
export class TableRender {
  readonly people = people;
  readonly statusColor = statusColor;
  readonly badge = BADGE;
  readonly initials = initials;
  readonly columns = columns;
  readonly trackBy = (item: Person) => item.id;
}
