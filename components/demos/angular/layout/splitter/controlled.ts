import { Component, signal } from "@angular/core";
import { HarButton, HarButtonGroup, HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";
import type { SplitterSize } from "@harjs/angular-ui/types";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarButton, HarButtonGroup, HarSplitter, HarSplitterPanel],
  template: `
    <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
      <har-button-group>
        <button harButton variant="outlined" color="gray" size="sm" (click)="sizes.set([30, 70])">30 / 70</button>
        <button harButton variant="outlined" color="gray" size="sm" (click)="sizes.set([50, 50])">50 / 50</button>
      </har-button-group>
      <har-splitter [(sizes)]="sizes" style="height: 240px" [config]="{ locale: 'en' }">
        <har-splitter-panel [config]="{ minSize: 10 }">
          <div [style]="pane">{{ sizes()[0] }}%</div>
        </har-splitter-panel>
        <har-splitter-panel [config]="{ minSize: 10 }">
          <div [style]="pane">{{ sizes()[1] }}%</div>
        </har-splitter-panel>
      </har-splitter>
    </div>
  `,
})
export class SplitterControlled {
  readonly sizes = signal<SplitterSize[]>([50, 50]);
  readonly pane = PANE;
}
