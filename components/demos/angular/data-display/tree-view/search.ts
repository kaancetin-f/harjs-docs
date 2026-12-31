import { Component } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";

type Place = { id: string; title: string; capital?: string; subitems?: Place[] };

const continents: Place[] = [
  {
    id: "europe",
    title: "Europe",
    subitems: [
      { id: "fr", title: "France", capital: "Paris" },
      { id: "it", title: "Italy", capital: "Rome" },
      { id: "pt", title: "Portugal", capital: "Lisbon" },
    ],
  },
  {
    id: "asia",
    title: "Asia",
    subitems: [
      { id: "jp", title: "Japan", capital: "Tokyo" },
      { id: "kr", title: "South Korea", capital: "Seoul" },
    ],
  },
  { id: "africa", title: "Africa", subitems: [{ id: "ke", title: "Kenya", capital: "Nairobi" }] },
];

@Component({
  imports: [HarTreeView],
  template: `
    <ng-template #renderItem let-item>
      {{ item.title }}
      @if (item.capital) {
        <span style="color: var(--color-text-secondary)">{{ item.capital }}</span>
      }
    </ng-template>
    <har-tree-view
      [data]="continents"
      [itemKey]="itemKey"
      [searchText]="searchText"
      [config]="{ search: true, texts: { search: 'Country or capital…' }, locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewSearch {
  readonly continents = continents;
  readonly itemKey = (item: Place) => item.id;
  readonly searchText = (item: Place) => `${item.title} ${item.capital ?? ""}`;
}
