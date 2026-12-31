import { Component } from "@angular/core";
import { HarGantt } from "@harjs/angular-ui";
import type { GanttTask } from "@harjs/angular-ui/types";

const tasks: GanttTask[] = [
  {
    id: "po-001",
    code: "PO-2026-001",
    name: "Shaft Assembly",
    type: "production-order",
    start: "2026-09-28T08:00:00",
    end: "2026-10-08T17:00:00",
    status: "in-progress",
    progress: 55,
    priority: 1,
  },
  {
    id: "op-010",
    parentId: "po-001",
    code: "OP-010",
    name: "Cutting",
    type: "operation",
    start: "2026-09-28T08:00:00",
    end: "2026-09-29T12:00:00",
    plannedStart: "2026-09-28T08:00:00",
    plannedEnd: "2026-09-29T12:00:00",
    actualStart: "2026-09-28T08:15:00",
    actualEnd: "2026-09-29T11:40:00",
    status: "completed",
    progress: 100,
    resourceId: "press-01",
    quantity: 200,
    completedQuantity: 200,
  },
  {
    id: "op-020",
    parentId: "po-001",
    code: "OP-020",
    name: "CNC Machining",
    type: "operation",
    start: "2026-09-30T08:00:00",
    end: "2026-10-02T16:00:00",
    plannedStart: "2026-09-29T13:00:00",
    plannedEnd: "2026-10-01T16:00:00",
    actualStart: "2026-09-30T08:25:00",
    status: "delayed",
    progress: 62,
    resourceId: "cnc-01",
    critical: true,
    quantity: 200,
    completedQuantity: 124,
  },
  {
    id: "op-025",
    parentId: "po-001",
    code: "OP-025",
    name: "Setup / Changeover",
    type: "setup",
    start: "2026-09-30T06:30:00",
    end: "2026-09-30T08:00:00",
    status: "completed",
    progress: 100,
    resourceId: "cnc-01",
  },
  {
    id: "op-030",
    parentId: "po-001",
    code: "OP-030",
    name: "Welding",
    type: "operation",
    start: "2026-10-03T08:00:00",
    end: "2026-10-05T12:00:00",
    plannedStart: "2026-10-02T08:00:00",
    plannedEnd: "2026-10-04T12:00:00",
    status: "planned",
    progress: 0,
    resourceId: "cnc-02",
    critical: true,
  },
  {
    id: "op-040",
    parentId: "po-001",
    code: "OP-040",
    name: "Painting",
    type: "operation",
    start: "2026-10-06T08:00:00",
    end: "2026-10-07T12:00:00",
    status: "planned",
    progress: 0,
    resourceId: "press-01",
  },
  {
    id: "op-050",
    parentId: "po-001",
    code: "OP-050",
    name: "Assembly",
    type: "operation",
    start: "2026-10-07T13:00:00",
    end: "2026-10-08T17:00:00",
    status: "planned",
    progress: 0,
    resourceId: "asm-01",
  },
  {
    id: "ms-final",
    parentId: "po-001",
    code: "MS-01",
    name: "Final Inspection",
    type: "milestone",
    start: "2026-10-08T17:00:00",
    end: "2026-10-08T17:00:00",
    status: "planned",
  },
];

@Component({
  imports: [HarGantt],
  template: `
    <har-gantt
      title="Planned vs actual"
      description="Gray baseline = planned · orange = actual · delayed CNC is highlighted"
      [data]="tasks"
      zoom="day"
      showPlanned
      showActual
      showProgress
      [config]="{ locale: 'en' }"
    />
  `,
})
export class GanttPlannedVsActual {
  readonly tasks = tasks;
}
