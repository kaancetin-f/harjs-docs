import { Component, signal } from "@angular/core";
import { HarGantt } from "@harjs/angular-ui";
import type { GanttTask } from "@harjs/angular-ui/types";

@Component({
  imports: [HarGantt],
  template: `
    <har-gantt
      title="Project timeline"
      description="Basic schedule view"
      [(data)]="tasks"
      zoom="day"
      [config]="{ locale: 'en' }"
    />
  `,
})
export class GanttBasic {
  readonly tasks = signal<GanttTask[]>([
    { id: 1, name: "Design", start: "2026-09-28", end: "2026-09-30", status: "completed", progress: 100 },
    { id: 2, name: "Prototype", start: "2026-10-01", end: "2026-10-04", status: "in-progress", progress: 45 },
    { id: 3, name: "Validation", start: "2026-10-05", end: "2026-10-08", status: "planned", progress: 0 },
  ]);
}
