import { Component } from "@angular/core";
import { HarChip, HarTransferList } from "@harjs/angular-ui";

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
  imports: [HarChip, HarTransferList],
  template: `
    <ng-template
      #renderItem
      let-item
      let-group="group"
      let-selectedCount="selectedCount"
      let-totalCount="totalCount"
      let-side="side"
      let-parents="parents"
    >
      @if (group) {
        <span style="display: flex; justify-content: space-between; gap: 8px">
          {{ item.title }}
          <har-chip
            size="xs"
            [color]="selectedCount > 0 ? 'blue' : 'gray'"
            [text]="selectedCount + ' of ' + totalCount"
          />
        </span>
      } @else {
        <span style="display: flex; flex-direction: column">
          <span>{{ item.title }}</span>
          @if (side === "target") {
            <span style="font-size: 0.75rem; color: var(--color-text-secondary)">{{ path(parents) }}</span>
          }
        </span>
      }
    </ng-template>
    <har-transfer-list
      [data]="branches"
      [itemKey]="itemKey"
      [value]="['izmir-1', 'izmir-2']"
      [config]="{ transferMode: 'flat', counter: false, locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TransferListRender {
  readonly branches = branches;
  readonly path = (parents: Unit[]) => parents.map((parent) => parent.title).join(" / ");
  readonly itemKey = (item: Unit) => item.id;
}
