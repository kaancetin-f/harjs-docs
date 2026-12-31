import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter style="height: 240px" [config]="{ resetOnDoubleClick: true, locale: 'en' }">
      <har-splitter-panel [config]="{ defaultSize: 35 }"><div [style]="pane">Starts at 35%</div></har-splitter-panel>
      <har-splitter-panel><div [style]="pane">B</div></har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterReset {
  readonly pane = PANE;
}
