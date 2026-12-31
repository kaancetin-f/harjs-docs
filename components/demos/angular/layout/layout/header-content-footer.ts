import { Component } from "@angular/core";
import {
  HarLayout,
  HarLayoutContent,
  HarLayoutFooter,
  HarLayoutHeader,
  HarLayoutSection,
  HarMenu,
} from "@harjs/angular-ui";

const data = [
  { key: "hcf-dashboard", render: "Dashboard", icon: "Front" as const },
  { key: "hcf-projects", render: "Projects", icon: "Document" as const },
  { key: "hcf-settings", render: "Settings", icon: "Filter" as const },
];

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutFooter, HarLayoutHeader, HarLayoutSection, HarMenu],
  template: `
    <div class="layout-demo" style="height: 280px">
      <har-layout name="docs-layout-hcf" [headerHeight]="56">
        <ng-template #actions><span style="font-size: 13px; color: var(--gray-500)">Account</span></ng-template>
        <header harLayoutHeader [actions]="actions">
          <strong style="font-size: 14px; flex-shrink: 0">HarJS</strong>
          <nav harMenu variant="horizontal" [data]="data"></nav>
        </header>
        <main harLayoutContent>
          <section harLayoutSection>
            <p style="margin: 0; font-size: 14px; line-height: 1.55; max-width: 42rem">
              Top navigation with header, content, and footer. No sider — the first-level menu sits in the header.
            </p>
          </section>
        </main>
        <footer harLayoutFooter><span style="font-size: 12px; color: var(--gray-500)">© HarJS</span></footer>
      </har-layout>
    </div>
  `,
})
export class LayoutHeaderContentFooter {
  readonly data = data;
}
