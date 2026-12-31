import { Component, signal } from "@angular/core";
import { HarChip, HarTable } from "@harjs/angular-ui";
import type { TableColumnProps } from "@harjs/angular-ui/types";

type Status = "Active" | "In review" | "Pending" | "Inactive" | "Failed";

type Project = {
  id: string;
  name: string;
  owner: string;
  team: string;
  priority: "High" | "Medium" | "Low";
  due: string;
  budget: number;
  status: Status;
};

const rows: [string, string, string, Status][] = [
  ["Northstar", "Maya Chen", "Design", "Active"],
  ["Atlas", "Eren Kaya", "Engineering", "In review"],
  ["Horizon", "Leah Kim", "Research", "Pending"],
  ["Relay", "Noah Brown", "Operations", "Inactive"],
  ["Harbor", "Zeynep Aydın", "Content", "Active"],
  ["Meridian", "Alex Morgan", "Engineering", "Failed"],
  ["Summit", "Deniz Arslan", "Design", "In review"],
  ["Fieldnote", "Taylor Reed", "Research", "Active"],
  ["Lumen", "Selin Demir", "Product", "Pending"],
  ["Orchard", "Sam Patel", "Operations", "Inactive"],
  ["Canvas", "Jamie Park", "Design", "Active"],
  ["Bridge", "Emre Yılmaz", "Product", "In review"],
];

const dues = ["2026-12-08", "2026-12-15", "2027-01-12", "2027-01-22", "2027-02-05", "2027-02-18"];

const budgets = [12000, 24500, 8000, 16000, 32000, 9500];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

const toOptions = (values: string[]) => values.map((value) => ({ value, text: value }));

const projects: Project[] = rows.map(([name, owner, team, status], index) => ({
  id: String(index + 1),
  name,
  owner,
  team,
  status,
  priority: (["High", "Medium", "Low"] as const)[index % 3],
  due: dues[index % 6],
  budget: budgets[index % 6],
}));

const statusColor: Record<string, "green" | "blue" | "orange" | "gray" | "red"> = {
  Active: "green",
  "In review": "blue",
  Pending: "orange",
  Inactive: "gray",
  Failed: "red",
};

const columns: TableColumnProps<Project>[] = [
  { title: "Project", key: "name", filterDataType: "string" },
  { title: "Owner", key: "owner", filterDataType: "string" },
  {
    title: "Team",
    key: "team",
    filterDataType: "string",
    filters: toOptions(["Content", "Design", "Engineering", "Operations", "Product", "Research"]),
  },
  {
    title: "Priority",
    key: "priority",
    filterDataType: "string",
    filters: toOptions(["High", "Medium", "Low"]),
  },
  {
    title: "Due date",
    key: "due",
    filterDataType: "date-multiple",
  },
  { title: "Budget", key: "budget", filterDataType: "number" },
  {
    title: "Status",
    key: "status",
    filterDataType: "string",
    filters: toOptions(["Active", "In review", "Pending", "Inactive", "Failed"]),
  },
];

@Component({
  imports: [HarChip, HarTable],
  template: `
    <ng-template #cellStatus let-item>
      <har-chip [text]="item.status" [color]="statusColor[item.status]" variant="surface" size="sm" />
    </ng-template>
    <ng-template #cellDue let-item>{{ day(item.due) }}</ng-template>
    <ng-template #cellBudget let-item>{{ money.format(item.budget) }}</ng-template>
    <har-table
      [trackBy]="trackBy"
      [data]="projects"
      [columns]="columns"
      [(selections)]="selected"
      [pagination]="{ totalRecords: projects.length, perPage: 5 }"
      [config]="{
        locale: 'en',
        isSearchable: true,
        isProperties: true,
        isStriped: true,
        globalSearch: { placeholder: 'Search projects, owners, teams...' },
        columnManagement: { storageKey: 'docs-table-search' },
      }"
      [cells]="{ status: cellStatus, due: cellDue, budget: cellBudget }"
    />
  `,
})
export class TableSearchable {
  readonly money = money;
  readonly day = (due: string) => day.format(new Date(`${due}T00:00:00`));
  readonly projects = projects;
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly selected = signal<Project[]>([]);
  readonly trackBy = (item: Project) => item.id;
}
