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
    <div class="layout-demo" style="height: 360px">
      <har-layout name="docs-layout-fixed-sider" [stickyHeader]="false" stickySider>
        <ng-template #logo><img src="/logo.svg" alt="" width="22" height="28" /></ng-template>
        <ng-template #logoMini><img src="/logo.svg" alt="" width="18" height="22" /></ng-template>
        <aside harLayoutSider footer="v1.0.0" [logo]="{ default: logo, mini: logoMini }">
          <nav harMenu [data]="data"></nav>
        </aside>
        <main harLayoutContent>
          <ng-template #actions><span style="font-size: 13px">Actions</span></ng-template>
          <header harLayoutHeader [actions]="actions"><strong style="font-size: 14px">Workspace</strong></header>
          <section harLayoutSection>
            <p style="margin: 0 0 12px; font-size: 14px; line-height: 1.5">
              Sticky sider keeps navigation in view while content scrolls.
            </p>
            @for (item of items; track item) {
              <p style="margin: 0 0 12px; font-size: 14px; line-height: 1.6; color: var(--gray-600)">
                Block {{ item }}. Long content to demonstrate a fixed sider beside a scrolling workspace.
              </p>
            }
          </section>
          <footer harLayoutFooter><span style="font-size: 12px">© HarJS</span></footer>
        </main>
      </har-layout>
    </div>
  `,
})
export class LayoutFixedSider {
  readonly data = data;
  readonly items = Array.from({ length: 18 }, (_, index) => index + 1);
}
