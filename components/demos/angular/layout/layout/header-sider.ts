import { Component } from "@angular/core";
import {
  HarLayout,
  HarLayoutContent,
  HarLayoutHeader,
  HarLayoutSection,
  HarLayoutSider,
  HarMenu,
} from "@harjs/angular-ui";

const data = [
  { key: "docs-sider-dashboard", render: "Dashboard", icon: "Front" as const },
  { key: "docs-sider-projects", render: "Projects", icon: "Document" as const },
  { key: "docs-sider-settings", render: "Settings", icon: "Filter" as const },
];

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutHeader, HarLayoutSection, HarLayoutSider, HarMenu],
  template: `
    <div class="layout-demo" style="height: 320px">
      <har-layout name="docs-layout-header-sider" [siderWidth]="220" [headerHeight]="56">
        <ng-template #actions><span style="font-size: 13px; color: var(--gray-500)">Docs</span></ng-template>
        <header harLayoutHeader [actions]="actions">
          <span style="display: inline-flex; align-items: center; gap: 10px">
            <img src="/logo.svg" alt="" width="18" height="22" />
            <strong style="font-size: 14px">Documentation</strong>
          </span>
        </header>
        <har-layout>
          <aside harLayoutSider collapsible><nav harMenu [data]="data"></nav></aside>
          <main harLayoutContent>
            <section harLayoutSection>
              <p style="margin: 0; font-size: 14px; line-height: 1.55; max-width: 42rem">
                Full-width header with a sider below — the documentation-site pattern. Nested
                <code>Layout</code>
                becomes a row when it contains a sider.
              </p>
            </section>
          </main>
        </har-layout>
      </har-layout>
    </div>
  `,
})
export class LayoutHeaderSider {
  readonly data = data;
}
