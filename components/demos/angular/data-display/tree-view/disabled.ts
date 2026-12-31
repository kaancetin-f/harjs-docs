import { Component } from "@angular/core";
import { HarChip, HarTreeView } from "@harjs/angular-ui";

type Room = { id: string; title: string; full?: boolean; subitems?: Room[] };

const rooms: Room[] = [
  {
    id: "floor-1",
    title: "Floor 1",
    subitems: [
      { id: "101", title: "Room 101" },
      { id: "102", title: "Room 102", full: true },
      { id: "103", title: "Room 103" },
    ],
  },
  {
    id: "floor-2",
    title: "Floor 2",
    full: true,
    subitems: [
      { id: "201", title: "Room 201" },
      { id: "202", title: "Room 202" },
    ],
  },
];

@Component({
  imports: [HarChip, HarTreeView],
  template: `
    <ng-template #renderItem let-item>
      {{ item.title }}
      @if (item.full) {
        <har-chip size="xs" color="red" text="Fully booked" />
      }
    </ng-template>
    <har-tree-view
      [data]="rooms"
      [itemKey]="itemKey"
      [itemDisabled]="itemDisabled"
      defaultExpanded
      [config]="{ title: 'Meeting rooms', locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewDisabled {
  readonly rooms = rooms;
  readonly itemKey = (item: Room) => item.id;
  readonly itemDisabled = (item: Room) => Boolean(item.full);
}
