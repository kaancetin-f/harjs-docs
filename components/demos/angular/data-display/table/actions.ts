import { Component, signal } from "@angular/core";
import { HarButton, HarChip, HarFlex, HarIcon, HarParagraph, HarTable } from "@harjs/angular-ui";
import type { TableColumnProps } from "@harjs/angular-ui/types";

type Status = "Active" | "Away";

type Person = {
  id: string;
  name: string;
  role: string;
  status: Status;
};

const statusColor: Record<string, "green" | "orange"> = {
  Active: "green",
  Away: "orange",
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
  imports: [HarButton, HarChip, HarFlex, HarIcon, HarParagraph, HarTable],
  template: `
    <ng-template #inboxIcon><svg harIcon="Inbox-Fill" [size]="16" /></ng-template>
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      <ng-template #cellStatus let-item>
        <har-chip [text]="item.status" [color]="statusColor[item.status]" variant="surface" size="sm" />
      </ng-template>
      <ng-template #extra>
        <button harButton variant="outlined" size="sm" [icon]="{ element: inboxIcon }" (click)="handleInvite()">
          Invite
        </button>
      </ng-template>
      <har-table
        title="Team"
        description="Custom extra buttons sit on the left. Pass text on an action to label it; the tooltip comes from locale."
        [trackBy]="trackBy"
        [data]="people()"
        [columns]="columns"
        [(selections)]="selected"
        [actions]="actions"
        [config]="{ locale: 'en', columnManagement: { enabled: false } }"
        [extra]="extra"
        [cells]="{ status: cellStatus }"
      />
      <p harParagraph size="sm" color="gray-500">{{ note() }}</p>
    </har-flex>
  `,
})
export class TableActions {
  readonly people = signal<Person[]>([
    { id: "1", name: "Ada Lovelace", role: "Engineer", status: "Active" },
    { id: "2", name: "Alan Turing", role: "Research", status: "Active" },
    { id: "3", name: "Grace Hopper", role: "Lead", status: "Away" },
  ]);
  readonly statusColor = statusColor;
  readonly columns = columns;
  readonly selected = signal<Person[]>([]);
  readonly note = signal("Use Invite on the left, or Create / Delete on the right.");
  readonly actions = {
    create: {
      onClick: () => {
        const id = String(this.people().length + 1);
        this.people.update((people) => [
          ...people,
          { id, name: `New teammate ${id}`, role: "Engineer", status: "Active" },
        ]);
        this.note.set("Created a teammate.");
      },
    },
    export: {
      title: "Export team",
      message: "Download the visible rows. In an app this would write CSV or PDF.",
      onClick: () => {
        this.note.set(`Export queued for ${this.people().length} rows.`);
      },
    },
    delete: {
      title: "Delete selected",
      message: "This removes the checked rows from local state.",
      onClick: () => {
        const ids = new Set(this.selected().map((item) => item.id));
        if (ids.size === 0) {
          this.note.set("Select at least one row to delete.");
          return;
        }

        this.people.set(this.people().filter((item) => !ids.has(item.id)));
        this.selected.set([]);
        this.note.set(`Removed ${ids.size} row${ids.size === 1 ? "" : "s"}.`);
      },
    },
  };
  readonly trackBy = (item: Person) => item.id;

  handleInvite() {
    const count = this.selected().length || this.people().length;
    this.note.set(`Invite queued for ${count} teammate${count === 1 ? "" : "s"}.`);
  }
}
