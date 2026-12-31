import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter style="height: 240px" [config]="{ locale: 'en' }">
      <har-splitter-panel [config]="{ defaultSize: 25, minSize: 10 }"><div [style]="pane">A</div></har-splitter-panel>
      <har-splitter-panel [config]="{ minSize: 10 }"><div [style]="pane">B</div></har-splitter-panel>
      <har-splitter-panel [config]="{ defaultSize: 25, minSize: 10 }"><div [style]="pane">C</div></har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterMultiple {
  readonly pane = PANE;
}
