import { Component } from "@angular/core";
import { HarChip, HarTable } from "@harjs/angular-ui";
import type { TableColumnProps } from "@harjs/angular-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  status: Status;
};

const people: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", status: "Active" },
  { id: "2", name: "Alan Turing", role: "Research", status: "Active" },
  { id: "3", name: "Grace Hopper", role: "Lead", status: "Away" },
  { id: "4", name: "Katherine Johnson", role: "Analyst", status: "Active" },
  { id: "5", name: "Margaret Hamilton", role: "Engineer", status: "On leave" },
];

const statusColor: Record<string, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const rowTone: Record<Status, string> = {
  Active: "transparent",
  Away: "color-mix(in srgb, var(--orange-400) 10%, transparent)",
  "On leave": "color-mix(in srgb, var(--gray-500) 10%, transparent)",
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name" },
  { title: "Role", key: "role" },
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
      description="\`rowBackgroundColor\` tints the whole row from the item."
      [trackBy]="trackBy"
      [data]="people"
      [columns]="columns"
      [rowBackgroundColor]="rowBackgroundColor"
      [config]="{ locale: 'en', columnManagement: { enabled: false } }"
      [cells]="{ status: cellStatus }"
    />
  `,
})
export class TableRowTone {
  readonly people = people;
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly trackBy = (item: Person) => item.id;
  readonly rowBackgroundColor = (item: Person) => rowTone[item.status];
}
