import { Component } from "@angular/core";
import { HarButton, HarEmptyState } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarEmptyState],
  template: `
    <ng-template #action><button harButton size="sm">Create record</button></ng-template>
    <har-empty-state
      illustration="inbox"
      title="No records yet"
      description="Records you create will appear here."
      [action]="action"
    />
  `,
})
export class EmptyStateBasic {}
