import { Component, signal } from "@angular/core";
import { HarButton, HarDrawer, HarFlex, HarParagraph } from "@harjs/angular-ui";

const ORIENTATIONS = ["vertical", "horizontal"] as const;

const VARIANTS = ["underline", "pill", "segmented", "folder", "minimal"] as const;

const TABS = [{ title: "Overview" }, { title: "Activity" }, { title: "Settings" }];

const TEXTS = [
  "Project overview and status for the Aurora release.",
  "Comments, deploys, and review events from the last 24 hours.",
  "Workspace preferences. Changes save to this browser session.",
];

@Component({
  imports: [HarButton, HarDrawer, HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
        @for (value of orientations; track value) {
          <button
            harButton
            [variant]="orientation() === value ? 'filled' : 'outlined'"
            color="primary"
            (click)="handleOrientation(value)"
          >
            {{ value[0].toUpperCase() + value.slice(1) }}
          </button>
        }
      </har-flex>
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
        @for (value of variants; track value) {
          <button
            harButton
            [variant]="variant() === value ? 'filled' : 'outlined'"
            color="primary"
            (click)="handleVariant(value)"
          >
            {{ value[0].toUpperCase() + value.slice(1) }}
          </button>
        }
      </har-flex>
      <ng-template #content let-index="index">
        <p harParagraph>{{ texts[index] }}</p>
      </ng-template>
      <har-drawer
        [(open)]="open"
        name="docs-drawer-tabs"
        title="Workspace"
        size="md"
        [tabs]="tabs"
        [config]="{ tabs: { orientation: orientation(), variant: variant() } }"
        [content]="content"
      />
    </har-flex>
  `,
})
export class DrawerTabs {
  readonly orientations = ORIENTATIONS;
  readonly variants = VARIANTS;
  readonly tabs = TABS;
  readonly texts = TEXTS;
  readonly open = signal(false);
  readonly orientation = signal<(typeof ORIENTATIONS)[number]>("vertical");
  readonly variant = signal<(typeof VARIANTS)[number]>("underline");

  handleOrientation(value: (typeof ORIENTATIONS)[number]) {
    this.orientation.set(value);
    this.open.set(true);
  }

  handleVariant(value: (typeof VARIANTS)[number]) {
    this.variant.set(value);
    this.open.set(true);
  }
}
