import { Component } from "@angular/core";
import { HarCalendar } from "@harjs/angular-ui";

type EventItem = {
  id: string;
  title: string;
  start: Date;
  end: Date;
};

const at = (dayOffset: number, startHour: number, startMinute: number, endHour: number, endMinute: number) => {
  const start = new Date();
  start.setDate(start.getDate() + dayOffset);
  start.setHours(startHour, startMinute, 0, 0);
  const end = new Date();
  end.setDate(end.getDate() + dayOffset);
  end.setHours(endHour, endMinute, 0, 0);
  return { start, end };
};

const events: EventItem[] = [
  { id: "1", title: "Design review", ...at(0, 10, 0, 11, 30) },
  { id: "2", title: "Sprint planning", ...at(1, 13, 0, 14, 0) },
  { id: "3", title: "Customer call", ...at(2, 9, 30, 10, 15) },
  { id: "4", title: "Release checklist", ...at(3, 15, 0, 16, 30) },
];

@Component({
  imports: [HarCalendar],
  template: `
    <ng-template #renderItem let-item>{{ item.title }}</ng-template>
    <har-calendar trackedBy="id" view="Month" [data]="events" [config]="{ locale: 'en' }" [renderItem]="renderItem" />
  `,
})
export class CalendarBasic {
  readonly events = events;
}
