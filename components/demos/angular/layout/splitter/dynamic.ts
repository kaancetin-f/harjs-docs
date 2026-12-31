import { Component, signal } from "@angular/core";
import { HarButton, HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const MAX_PANELS = 5;

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarButton, HarSplitter, HarSplitterPanel],
  template: `
    <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
      <button
        harButton
        variant="outlined"
        color="gray"
        size="sm"
        [disabled]="panels().length === maxPanels"
        (click)="handleAdd()"
      >
        Add panel
      </button>
      <har-splitter style="height: 240px" [config]="{ locale: 'en' }">
        @for (panel of panels(); track panel) {
          <har-splitter-panel [config]="{ minSize: 10 }">
            <div [style]="pane">
              <button
                harButton
                variant="borderless"
                color="gray"
                size="sm"
                [disabled]="panels().length === 1"
                (click)="handleRemove(panel)"
              >
                Remove {{ panel }}
              </button>
            </div>
          </har-splitter-panel>
        }
      </har-splitter>
    </div>
  `,
})
export class SplitterDynamic {
  readonly maxPanels = MAX_PANELS;
  readonly panels = signal([1, 2]);
  readonly pane = PANE;

  handleAdd() {
    this.panels.set([...this.panels(), Math.max(...this.panels()) + 1]);
  }

  handleRemove(panel: number) {
    this.panels.set(this.panels().filter((item) => item !== panel));
  }
}
