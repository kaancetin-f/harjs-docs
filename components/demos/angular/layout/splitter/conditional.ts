import { Component, signal } from "@angular/core";
import { HarSplitter, HarSplitterPanel, HarSwitch } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel, HarSwitch],
  template: `
    <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
      <div style="display: flex; gap: 24px">
        <har-switch [(checked)]="left" label="Left panel" />
        <har-switch [(checked)]="right" label="Right panel" />
      </div>
      <har-splitter style="height: 240px" [config]="{ locale: 'en' }">
        @if (left()) {
          <har-splitter-panel id="left-panel" [config]="{ defaultSize: 25, minSize: 15 }">
            <div [style]="pane">Left</div>
          </har-splitter-panel>
        }
        <har-splitter-panel [config]="{ minSize: 30 }"><div [style]="pane">Center</div></har-splitter-panel>
        @if (right()) {
          <har-splitter-panel id="right-panel" [config]="{ defaultSize: 25, minSize: 15 }">
            <div [style]="pane">Right</div>
          </har-splitter-panel>
        }
      </har-splitter>
    </div>
  `,
})
export class SplitterConditional {
  readonly left = signal(true);
  readonly right = signal(true);
  readonly pane = PANE;
}
