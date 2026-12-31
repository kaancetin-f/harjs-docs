import { Component, signal } from "@angular/core";
import { HarTable } from "@harjs/angular-ui";
import type { TableColumnProps } from "@harjs/angular-ui/types";

type Person = {
  id: string;
  name: string;
  role: string;
  hours: number;
  billable: boolean;
};

const roles = [
  { value: "Engineer", text: "Engineer" },
  { value: "Lead", text: "Lead" },
  { value: "Analyst", text: "Analyst" },
  { value: "Research", text: "Research" },
];

const columns: TableColumnProps<Person>[] = [
  {
    title: "Name",
    key: "name",
    editable: () => ({ type: "string" }),
  },
  {
    title: "Role",
    key: "role",
    editable: () => ({ type: "single-select", options: roles }),
  },
  {
    title: "Hours",
    key: "hours",
    config: { alignContent: "right", width: 96 },
    editable: () => ({ type: "number" }),
  },
  {
    title: "Billable",
    key: "billable",
    editable: () => ({ type: "boolean" }),
  },
];

@Component({
  imports: [HarTable],
  template: `
    <har-table
      title="Timesheet"
      description="Edit a cell and \`(rowEdit)\` writes the row back into state."
      [trackBy]="trackBy"
      [data]="people()"
      [columns]="columns"
      (rowEdit)="handleEdit($event.item)"
      [config]="{ locale: 'en', columnManagement: { enabled: false } }"
    />
  `,
})
export class TableEditable {
  readonly people = signal<Person[]>([
    { id: "1", name: "Ada Lovelace", role: "Engineer", hours: 36, billable: true },
    { id: "2", name: "Alan Turing", role: "Research", hours: 32, billable: true },
    { id: "3", name: "Grace Hopper", role: "Lead", hours: 20, billable: false },
    { id: "4", name: "Katherine Johnson", role: "Analyst", hours: 40, billable: true },
  ]);
  readonly columns = columns;
  readonly trackBy = (item: Person) => item.id;

  handleEdit(item: Person) {
    this.people.set(this.people().map((row) => (row.id === item.id ? item : row)));
  }
}
