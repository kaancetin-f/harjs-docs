import { Component } from "@angular/core";
import { HarTransferList } from "@harjs/angular-ui";

type Unit = { id: string; title: string; note?: string; subitems?: Unit[] };

const permissions: Unit[] = [
  { id: "read", title: "Read", note: "View records" },
  { id: "write", title: "Write", note: "Create and edit records" },
  { id: "export", title: "Export", note: "Download reports" },
  { id: "delete", title: "Delete", note: "Remove records" },
  { id: "owner", title: "Owner", note: "Reserved for administrators" },
];

@Component({
  imports: [HarTransferList],
  template: `
    <ng-template #renderItem let-item>
      <span style="display: flex; flex-direction: column">
        <span>{{ item.title }}</span>
        <span style="font-size: 0.75rem">{{ item.note }}</span>
      </span>
    </ng-template>
    <har-transfer-list
      [data]="permissions"
      [itemKey]="itemKey"
      [itemDisabled]="itemDisabled"
      [config]="{ locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TransferListDisabled {
  readonly permissions = permissions;
  readonly itemKey = (item: Unit) => item.id;
  readonly itemDisabled = (item: Unit) => item.id === "owner";
}
