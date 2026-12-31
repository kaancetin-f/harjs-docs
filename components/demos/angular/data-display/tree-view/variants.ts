import { Component } from "@angular/core";
import { HarIcon, HarTreeView } from "@harjs/angular-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const VARIANTS = ["surface", "filled"] as const;

const mailboxes: Item[] = [
  {
    id: "inbox",
    title: "Inbox",
    subitems: [
      { id: "invoices", title: "Invoices" },
      { id: "travel", title: "Travel" },
    ],
  },
  { id: "drafts", title: "Drafts" },
  { id: "sent", title: "Sent" },
];

@Component({
  imports: [HarIcon, HarTreeView],
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
      @for (variant of variants; track variant) {
        <ng-template #renderItem let-item>
          <svg harIcon="Envelope" />
          {{ item.title }}
        </ng-template>
        <har-tree-view
          [variant]="variant"
          [data]="mailboxes"
          [itemKey]="itemKey"
          defaultExpanded
          value="invoices"
          [config]="{ title: variant, locale: 'en' }"
          [renderItem]="renderItem"
        />
      }
    </div>
  `,
})
export class TreeViewVariants {
  readonly variants = VARIANTS;
  readonly mailboxes = mailboxes;
  readonly itemKey = (item: Item) => item.id;
}
