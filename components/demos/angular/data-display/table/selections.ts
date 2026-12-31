import { Component, computed, signal } from "@angular/core";
import { HarChip, HarFlex, HarParagraph, HarTable } from "@harjs/angular-ui";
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

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name" },
  { title: "Role", key: "role" },
  {
    title: "Status",
    key: "status",
  },
];

@Component({
  imports: [HarChip, HarFlex, HarParagraph, HarTable],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      <ng-template #cellStatus let-item>
        <har-chip [text]="item.status" [color]="statusColor[item.status]" variant="surface" size="sm" />
      </ng-template>
      <har-table
        title="Team"
        description="Pass \`selections\` to add a checkbox column. Leave rows can be locked."
        [trackBy]="trackBy"
        [data]="people"
        [columns]="columns"
        [(selections)]="selected"
        [selectionDisabled]="selectionDisabled"
        [config]="{ locale: 'en', columnManagement: { enabled: false } }"
        [cells]="{ status: cellStatus }"
      />
      <p harParagraph size="sm" color="gray-500">{{ note() }}</p>
    </har-flex>
  `,
})
export class TableSelections {
  readonly people = people;
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly selected = signal<Person[]>([]);
  readonly note = computed(() =>
    this.selected().length === 0
      ? "No rows selected. Margaret Hamilton is locked while on leave."
      : `Selected · ${this.selected()
          .map((item) => item.name)
          .join(", ")}`,
  );
  readonly trackBy = (item: Person) => item.id;
  readonly selectionDisabled = (item: Person) => item.status === "On leave";
}
