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

const birimler: Unit[] = [
  city("ankara", "Ankara", 26, "Birimi"),
  city("diyarbakir", "Diyarbakır", 6, "Birimi"),
  city("izmir", "İzmir", 3, "Birimi"),
  city("istanbul", "İstanbul", 21, "Birimi"),
  city("erzurum", "Erzurum", 8, "Birimi"),
];

@Component({
  imports: [HarTransferList],
  template: `
    <ng-template #renderItem let-item>{{ item.title }}</ng-template>
    <har-transfer-list [data]="birimler" [itemKey]="itemKey" [config]="config" [renderItem]="renderItem" />
  `,
})
export class TransferListTexts {
  readonly birimler = birimler;
  readonly itemKey = (item: Unit) => item.id;
  readonly config = {
    source: {
      title: "Tüm Birimler",
      searchPlaceholder: "Birim ara…",
      selectAllLabel: "Tüm birimleri seç",
      countLabel: (count: number) => `${count} Birim`,
    },
    target: {
      title: (count: number) => `Seçilenler (${count})`,
      countLabel: (count: number) => `${count} Birim`,
      empty: "Gösterilecek birim yok.",
    },
    locale: "tr",
  };
}
