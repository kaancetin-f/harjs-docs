import { Component } from "@angular/core";
import { HarButton, HarEmptyState } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarEmptyState],
  template: `
    <ng-template #action>
      <button harButton size="sm" variant="outlined" color="gray">Clear filters</button>
    </ng-template>
    <har-empty-state
      illustration="search"
      title="No results found"
      description="Try a different keyword or clear the filters."
      [action]="action"
    />
  `,
})
export class EmptyStateSearch {}
