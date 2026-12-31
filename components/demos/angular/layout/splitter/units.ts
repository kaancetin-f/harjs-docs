import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter style="height: 240px" [config]="{ locale: 'en' }">
      <har-splitter-panel [config]="{ defaultSize: '200px', minSize: '120px', maxSize: '20rem' }">
        <div [style]="pane">Keeps its width</div>
      </har-splitter-panel>
      <har-splitter-panel><div [style]="pane">Takes the rest</div></har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterUnits {
  readonly pane = PANE;
}
