import { Component, computed, signal } from "@angular/core";
import { HarCard, HarDiagram, HarDnD } from "@harjs/angular-ui";

type Step = { id: string; title: string; hint: string };

@Component({
  imports: [HarCard, HarDiagram, HarDnD],
  template: `
    <div style="display: flex; gap: var(--space-16); width: 100%; height: 25rem">
      <div
        style="position: relative; flex: 1; min-width: 0; height: 100%; overflow: hidden; border-radius: var(--radius-12)"
      >
        <ng-template #renderNode let-node>
          <span class="node-box">
            <span class="node-box-icon">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" stroke="currentColor" stroke-width="1.4" />
                <path d="M5 7.5h6M5 10h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              </svg>
            </span>
            <span>{{ node.data }}</span>
          </span>
        </ng-template>
        <har-diagram
          [nodes]="nodes()"
          [edges]="edges()"
          [config]="{ locale: 'en', color: 'var(--pink-500)' }"
          [renderNode]="renderNode"
        />
      </div>
      <div style="flex-shrink: 0; width: 14.5rem; height: 100%; overflow: auto">
        <har-card title="Order" variant="outlined" color="gray-500" [border]="{ radius: '12' }">
          <ng-template #renderItem let-item let-index="index">
            <har-card
              [title]="index + 1 + '. ' + item.title"
              variant="surface"
              color="gray-500"
              [border]="{ radius: '8' }"
            >
              {{ item.hint }}
            </har-card>
          </ng-template>
          <har-dnd [(data)]="steps" [itemKey]="itemKey" [renderItem]="renderItem" />
        </har-card>
      </div>
    </div>
  `,
})
export class DiagramWithDnd {
  readonly steps = signal<Step[]>([
    { id: "collect", title: "Collect", hint: "Requirements" },
    { id: "review", title: "Review", hint: "Design + API" },
    { id: "ship", title: "Ship", hint: "Release" },
  ]);
  readonly nodes = computed(() =>
    this.steps().map((step, index) => ({
      id: step.id,
      position: { x: 28 + index * 200, y: 48 },
      data: `${step.title} · ${step.hint}`,
    })),
  );
  readonly edges = computed(() =>
    this.steps()
      .slice(1)
      .map((step, index) => ({
        id: `e-${this.steps()[index].id}-${step.id}`,
        from: { id: this.steps()[index].id, port: "right" as const },
        to: { id: step.id, port: "left" as const },
      })),
  );
  readonly itemKey = (item: Step) => item.id;
}
