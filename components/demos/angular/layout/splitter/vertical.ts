import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter orientation="vertical" style="height: 280px" [config]="{ locale: 'en' }">
      <har-splitter-panel><div [style]="pane">A</div></har-splitter-panel>
      <har-splitter-panel><div [style]="pane">B</div></har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterVertical {
  readonly pane = PANE;
}
