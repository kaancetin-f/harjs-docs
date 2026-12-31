import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter style="height: 320px" [config]="{ locale: 'en' }">
      <har-splitter-panel [config]="{ defaultSize: 40, minSize: 15 }"><div [style]="pane">A</div></har-splitter-panel>
      <har-splitter-panel [config]="{ minSize: 15 }">
        <har-splitter orientation="vertical" variant="borderless" [config]="{ locale: 'en' }">
          <har-splitter-panel [config]="{ minSize: 15 }"><div [style]="pane">B1</div></har-splitter-panel>
          <har-splitter-panel [config]="{ minSize: 15 }"><div [style]="pane">B2</div></har-splitter-panel>
        </har-splitter>
      </har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterNested {
  readonly pane = PANE;
}
