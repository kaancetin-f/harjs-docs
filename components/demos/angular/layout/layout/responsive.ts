import { Component } from "@angular/core";
import {
  HarLayout,
  HarLayoutContent,
  HarLayoutFooter,
  HarLayoutHeader,
  HarLayoutSection,
  HarLayoutSider,
  HarMenu,
} from "@harjs/angular-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: "Front" as const },
  { key: "projects", render: "Projects", icon: "Document" as const },
  { key: "settings", render: "Settings", icon: "Filter" as const },
];

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutFooter, HarLayoutHeader, HarLayoutSection, HarLayoutSider, HarMenu],
  template: `
    <div class="layout-demo" style="height: 320px">
      <har-layout name="docs-layout-responsive">
        <ng-template #logo><img src="/logo.svg" alt="" width="22" height="28" /></ng-template>
        <ng-template #logoMini><img src="/logo.svg" alt="" width="18" height="22" /></ng-template>
        <aside harLayoutSider footer="v1.0.0" [logo]="{ default: logo, mini: logoMini }">
          <nav harMenu [data]="data"></nav>
        </aside>
        <main harLayoutContent>
          <ng-template #actions><span style="font-size: 13px">Actions</span></ng-template>
          <header harLayoutHeader [actions]="actions"><strong style="font-size: 14px">Workspace</strong></header>
          <section harLayoutSection>
            <p style="margin: 0; font-size: 14px; line-height: 1.5">
              Below 768px the sider leaves the document flow and becomes a drawer. Open it from the header menu button,
              the backdrop, Escape, or the in-panel close control.
            </p>
          </section>
          <footer harLayoutFooter><span style="font-size: 12px">© HarJS</span></footer>
        </main>
      </har-layout>
    </div>
  `,
})
export class LayoutResponsive {
  readonly data = data;
}
