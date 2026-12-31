import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarTabs } from "@harjs/angular-ui";

const TABS = [{ title: "Overview" }, { title: "Activity" }];

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarTabs],
  template: `
    <ng-template #content let-tab let-index="index">
      <har-flex alignItems="center" gap="var(--space-12)">
        <p harParagraph>{{ tab.title }} panel</p>
        @if (index === 0) {
          <button harButton size="sm" variant="outlined" color="gray" (click)="active.set(1)">Go to Activity</button>
        }
      </har-flex>
    </ng-template>
    <har-tabs [(activeTab)]="active" name="docs-tabs-slot" [tabs]="tabs" [content]="content" />
  `,
})
export class TabsSlot {
  readonly active = signal(0);
  readonly tabs = TABS;
}
