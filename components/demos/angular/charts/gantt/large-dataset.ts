import { Component } from "@angular/core";
import { HarGantt } from "@harjs/angular-ui";
import type { GanttResource, GanttTask } from "@harjs/angular-ui/types";

const resources: GanttResource[] = [
  { id: "plant-a", name: "Plant A", type: "plant" },
  { id: "wc-01", name: "Work Center 01", parentId: "plant-a", type: "work-center", code: "WC-01" },
  { id: "cnc-01", name: "CNC-01", parentId: "wc-01", type: "machine", code: "CNC-01" },
  { id: "cnc-02", name: "CNC-02", parentId: "wc-01", type: "machine", code: "CNC-02" },
  { id: "wc-02", name: "Work Center 02", parentId: "plant-a", type: "work-center", code: "WC-02" },
  { id: "press-01", name: "PRESS-01", parentId: "wc-02", type: "machine", code: "PRESS-01" },
  { id: "plant-b", name: "Plant B", type: "plant" },
  { id: "assembly", name: "Assembly", parentId: "plant-b", type: "work-center", code: "ASM" },
  { id: "asm-01", name: "ASM-01", parentId: "assembly", type: "machine", code: "ASM-01" },
];

const createLargeDataset = (count = 1000): GanttTask[] => {
  const startBase = new Date(2026, 8, 1).getTime();
  return Array.from({ length: count }, (_, i) => {
    const dayOffset = i % 60;
    const durationDays = 1 + (i % 5);
    const start = new Date(startBase + dayOffset * 86_400_000);
    const end = new Date(start.getTime() + durationDays * 86_400_000);
    return {
      id: `task-${i}`,
      name: `Operation ${i + 1}`,
      code: `OP-${String(i + 1).padStart(4, "0")}`,
      type: "operation" as const,
      start: start.toISOString(),
      end: end.toISOString(),
      status: (["planned", "in-progress", "completed", "delayed"] as const)[i % 4],
      progress: (i * 17) % 100,
      resourceId: ["cnc-01", "cnc-02", "press-01", "asm-01"][i % 4],
    };
  });
};

const tasks = createLargeDataset();

@Component({
  imports: [HarGantt],
  template: `
    <har-gantt
      title="Large dataset"
      description="1000 operations · row + timeline virtualization"
      [data]="tasks"
      [resources]="resources"
      viewMode="resource"
      zoom="week"
      density="compact"
      [showDependencies]="false"
      [showPlanned]="false"
      [showActual]="false"
      [config]="{ locale: 'en' }"
      [pagination]="{ totalRecords: 1000, perPage: 100 }"
    />
  `,
})
export class GanttLargeDataset {
  readonly resources = resources;
  readonly tasks = tasks;
}
