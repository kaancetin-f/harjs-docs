import { afterNextRender, Component, signal } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";
import type { SplitterSize } from "@harjs/angular-ui/types";

const STORAGE_KEY = "docs-angular-splitter-sizes";

const handleResizeEnd = (next: SplitterSize[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(next));

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter
      [(sizes)]="sizes"
      style="height: 240px"
      [config]="{ locale: 'en' }"
      (resizeEnd)="handleResizeEnd($event)"
    >
      <har-splitter-panel><div [style]="pane">Resize, then reload the page</div></har-splitter-panel>
      <har-splitter-panel><div [style]="pane">B</div></har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterStorage {
  readonly sizes = signal<SplitterSize[]>([30, 70]);
  readonly handleResizeEnd = handleResizeEnd;
  readonly pane = PANE;

  constructor() {
    afterNextRender(() => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) this.sizes.set(JSON.parse(stored));
    });
  }
}
