import { Component, signal } from "@angular/core";
import { HarSegmentedControl, HarTransferList } from "@harjs/angular-ui";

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

@Component({
  imports: [HarSegmentedControl, HarTransferList],
  template: `
    <div style="display: flex; flex-direction: column; gap: 16px; width: 100%">
      <har-segmented-control
        [(value)]="mode"
        aria-label="Transfer mode"
        [options]="[
          { value: 'flat', label: 'Flat' },
          { value: 'tree', label: 'Tree' },
        ]"
      />
      <ng-template #renderItem let-item>{{ item.title }}</ng-template>
      <har-transfer-list
        [data]="branches"
        [itemKey]="itemKey"
        [value]="['ankara-1', 'ankara-2', 'izmir-1']"
        [config]="{ transferMode: mode(), locale: 'en' }"
        [renderItem]="renderItem"
      />
    </div>
  `,
})
export class TransferListTransferMode {
  readonly branches = branches;
  readonly mode = signal<"tree" | "flat">("flat");
  readonly itemKey = (item: Unit) => item.id;
}
