import { Component } from "@angular/core";
import { HarCalendar, HarFlex } from "@harjs/angular-ui";

type EventItem = {
  id: string;
  title: string;
  start: Date;
  end: Date;
};

const at = (startHour: number, startMinute: number, endHour: number, endMinute: number) => {
  const start = new Date();
  start.setHours(startHour, startMinute, 0, 0);
  const end = new Date();
  end.setHours(endHour, endMinute, 0, 0);
  return { start, end };
};

const events: EventItem[] = [
  { id: "1", title: "Standup", ...at(9, 0, 9, 30) },
  { id: "2", title: "Pairing", ...at(9, 15, 10, 45) },
  { id: "3", title: "Design critique", ...at(9, 30, 11, 0) },
  { id: "4", title: "Office hours", ...at(14, 0, 15, 0) },
  { id: "5", title: "Incident review", ...at(14, 30, 16, 0) },
];

@Component({
  imports: [HarCalendar, HarFlex],
  template: `
    <har-flex flexDirection="column" width="100%" height="36rem">
      <ng-template #renderItem let-item>{{ item.title }}</ng-template>
      <har-calendar trackedBy="id" [data]="events" view="Day" [config]="{ locale: 'en' }" [renderItem]="renderItem" />
    </har-flex>
  `,
})
export class CalendarOverlapping {
  readonly events = events;
}
