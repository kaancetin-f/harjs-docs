import { Component } from "@angular/core";
import { HarFlex, HarMenu, HarParagraph } from "@harjs/angular-ui";

const data = [
  { key: "one", render: "Overview" },
  {
    key: "catalog",
    type: "group" as const,
    render: "Catalog",
    submenu: [
      { key: "items", render: "Items" },
      { key: "collections", render: "Collections" },
    ],
  },
  { key: "three", render: "Reports" },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";

@Component({
  imports: [HarFlex, HarMenu, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <div [style]="frame"><nav harMenu [data]="data"></nav></div>
      <p harParagraph size="sm" color="gray-600">
        Tab moves into the list. Arrow Up/Down move between visible items. Arrow Right opens a group, Arrow Left closes
        it. Escape closes the open submenu and returns focus to the parent.
      </p>
    </har-flex>
  `,
})
export class MenuKeyboard {
  readonly data = data;
  readonly frame = FRAME;
}
