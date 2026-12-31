import { Component } from "@angular/core";
import { HarIcon, HarTreeView } from "@harjs/angular-ui";

type Media = { id: string; title: string; kind?: "FileImage" | "FileAudio" | "FileVideo"; subitems?: Media[] };

const library: Media[] = [
  {
    id: "holiday",
    title: "Summer holiday",
    subitems: [
      { id: "beach", title: "Beach at sunset", kind: "FileImage" },
      { id: "waves", title: "Sound of the waves", kind: "FileAudio" },
      { id: "diving", title: "First dive", kind: "FileVideo" },
    ],
  },
  { id: "birthday", title: "Birthday", subitems: [{ id: "cake", title: "Cutting the cake", kind: "FileVideo" }] },
];

const icons = { expand: "Add", collapse: "Dash" } as const;

@Component({
  imports: [HarIcon, HarTreeView],
  template: `
    <ng-template #renderItem let-item>
      <svg [harIcon]="item.kind ?? 'CameraReels'" />
      {{ item.title }}
    </ng-template>
    <har-tree-view
      [config]="{ title: 'Albums', icons, locale: 'en' }"
      [data]="library"
      [itemKey]="itemKey"
      [defaultExpanded]="['holiday']"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewIcons {
  readonly library = library;
  readonly icons = icons;
  readonly itemKey = (item: Media) => item.id;
}
