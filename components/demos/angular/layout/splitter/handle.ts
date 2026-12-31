import { Component } from "@angular/core";
import { HarIcon, HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarIcon, HarSplitter, HarSplitterPanel],
  template: `
    <ng-template #dots><svg harIcon="DotsThree" [size]="16" style="rotate: 90deg" /></ng-template>
    <div style="display: grid; gap: 16px; width: 100%">
      @for (item of [
          { title: "Line only", handle: { grip: false } },
          { title: "Grip only", handle: { line: false } },
          { title: "Custom icon", handle: { grip: dots } },
        ]; track item.title) {
        <har-splitter style="height: 120px" [config]="{ handle: item.handle, locale: 'en' }">
          <har-splitter-panel>
            <div [style]="pane">{{ item.title }}</div>
          </har-splitter-panel>
          <har-splitter-panel><div [style]="pane">B</div></har-splitter-panel>
        </har-splitter>
      }
    </div>
  `,
})
export class SplitterHandle {
  readonly pane = PANE;
}
