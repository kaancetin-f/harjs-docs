import { Component } from "@angular/core";
import { HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const COLORS = ["primary", "gray", "red", "green", "blue", "purple"] as const;

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarSplitter, HarSplitterPanel],
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 16px; width: 100%">
      @for (color of colors; track color) {
        <har-splitter [color]="color" style="height: 120px" [config]="{ locale: 'en' }">
          <har-splitter-panel>
            <div [style]="pane">{{ color }}</div>
          </har-splitter-panel>
          <har-splitter-panel><div [style]="pane">B</div></har-splitter-panel>
        </har-splitter>
      }
    </div>
  `,
})
export class SplitterColors {
  readonly colors = COLORS;
  readonly pane = PANE;
}
