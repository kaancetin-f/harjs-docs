import { Component, signal } from "@angular/core";
import { HarButton, HarIcon, HarMenu, HarSplitter, HarSplitterPanel } from "@harjs/angular-ui";

const data = [
  { key: "home", render: "Home", icon: "Front" as const },
  { key: "team", render: "Team", icon: "UsersThree" as const },
  { key: "calendar", render: "Calendar", icon: "Calendar" as const },
];

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";

@Component({
  imports: [HarButton, HarIcon, HarMenu, HarSplitter, HarSplitterPanel],
  template: `
    <har-splitter #splitter style="height: 280px" [config]="{ locale: 'en' }">
      <har-splitter-panel
        [config]="{ defaultSize: '220px', minSize: '160px', collapsible: true, collapsedSize: '56px' }"
        (collapse)="sidebarCollapsed.set($event)"
      >
        @if (sidebarCollapsed()) {
          <div style="display: grid; justify-items: center; gap: 24px; padding-block: 20px">
            @for (item of data; track item.key) {
              <span role="img" [attr.aria-label]="item.render"><svg [harIcon]="item.icon" [size]="16" /></span>
            }
          </div>
        } @else {
          <nav harMenu [data]="data"></nav>
        }
      </har-splitter-panel>
      <har-splitter-panel [config]="{ minSize: 30 }">
        <div [style]="pane"><button harButton variant="outlined" color="gray" size="sm" (click)="splitter.toggle(0)">
            {{ sidebarCollapsed() ? "Open sidebar" : "Close sidebar" }}
          </button></div>
      </har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterCollapsible {
  readonly data = data;
  readonly sidebarCollapsed = signal(false);
  readonly pane = PANE;
}
