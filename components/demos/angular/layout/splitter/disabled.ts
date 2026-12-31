import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter style="height: 240px" [config]="{ locale: 'en' }">
      <har-splitter-panel [config]="{ defaultSize: 25, resizable: false }">
        <div [style]="pane">Fixed</div>
      </har-splitter-panel>
      <har-splitter-panel [config]="{ minSize: 20 }"><div [style]="pane">B</div></har-splitter-panel>
      <har-splitter-panel [config]="{ minSize: 20 }"><div [style]="pane">C</div></har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterDisabled {
  readonly pane = PANE;
}
