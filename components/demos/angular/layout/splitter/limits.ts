import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter style="height: 240px" [config]="{ locale: 'en' }">
      <har-splitter-panel [config]="{ defaultSize: 30, minSize: 20, maxSize: 60 }">
        <div [style]="pane">20% – 60%</div>
      </har-splitter-panel>
      <har-splitter-panel><div [style]="pane">At least 40%</div></har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterLimits {
  readonly pane = PANE;
}
