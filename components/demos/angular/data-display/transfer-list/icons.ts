import { Component } from "@angular/core";
import { HarTransferList } from "@harjs/angular-ui";

type Unit = { id: string; title: string; note?: string; subitems?: Unit[] };

const city = (id: string, title: string, count: number, unit: string): Unit => ({
  id,
  title,
  subitems: Array.from({ length: count }, (_, index) => ({
    id: `${id}-${index + 1}`,
    title: `${title} ${unit} ${index + 1}`,
  })),
});

const branches: Unit[] = [
  city("ankara", "Ankara", 26, "Branch"),
  city("diyarbakir", "Diyarbakır", 6, "Branch"),
  city("izmir", "İzmir", 3, "Branch"),
  city("istanbul", "İstanbul", 21, "Branch"),
  city("erzurum", "Erzurum", 8, "Branch"),
];

const icons = {
  moveRight: "ArrowRight",
  moveAllRight: "ChevronBarRight",
  moveLeft: "ArrowLeft",
  moveAllLeft: "ChevronBarLeft",
  expand: "Add",
  collapse: "Dash",
  search: "Filter",
} as const;

@Component({
  imports: [HarTransferList],
  template: `
    <ng-template #renderItem let-item>{{ item.title }}</ng-template>
    <har-transfer-list
      [config]="{ icons, locale: 'en' }"
      [data]="branches"
      [itemKey]="itemKey"
      [renderItem]="renderItem"
    />
  `,
})
export class TransferListIcons {
  readonly branches = branches;
  readonly icons = icons;
  readonly itemKey = (item: Unit) => item.id;
}
