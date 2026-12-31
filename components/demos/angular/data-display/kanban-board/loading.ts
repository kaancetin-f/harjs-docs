import { Component } from "@angular/core";
import { HarFlex, HarKanbanBoard } from "@harjs/angular-ui";
import type { KanbanBoardColumnProps } from "@harjs/angular-ui/types";

const columns: KanbanBoardColumnProps<{ id: string }, { status: string }>[] = [
  {
    key: "todo",
    title: "To do",
    description: "Ready to pick up",
    titleColor: "#3b82f6",
    items: [],
    columnProperties: { status: "todo" },
  },
  {
    key: "doing",
    title: "In progress",
    description: "Actively moving",
    titleColor: "#f59e0b",
    items: [],
    columnProperties: { status: "doing" },
  },
  {
    key: "done",
    title: "Done",
    description: "Shipped this week",
    titleColor: "#22c55e",
    items: [],
    columnProperties: { status: "done" },
  },
];

@Component({
  imports: [HarFlex, HarKanbanBoard],
  template: `
    <har-flex flexDirection="column" width="100%" height="22rem">
      <har-kanban-board [trackBy]="trackBy" [columns]="columns" loading [config]="{ locale: 'en' }" />
    </har-flex>
  `,
})
export class KanbanBoardLoading {
  readonly columns = columns;
  readonly trackBy = (item: { id: string }) => item.id;
}
