import { Component, signal } from "@angular/core";
import {
  HarButton,
  HarIcon,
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
  imports: [
    HarButton,
    HarIcon,
    HarLayout,
    HarLayoutContent,
    HarLayoutFooter,
    HarLayoutHeader,
    HarLayoutSection,
    HarLayoutSider,
    HarMenu,
  ],
  template: `
    <ng-template #bulletListIcon><svg harIcon="BulletList" [size]="18" fill="currentColor" /></ng-template>
    <div class="layout-demo" style="height: 320px">
      <har-layout name="docs-layout-custom-trigger">
        <ng-template #logo><img src="/logo.svg" alt="" width="22" height="28" /></ng-template>
        <ng-template #logoMini><img src="/logo.svg" alt="" width="18" height="22" /></ng-template>
        <aside
          harLayoutSider
          [(collapsed)]="collapsed"
          [trigger]="null"
          footer="v1.0.0"
          [logo]="{ default: logo, mini: logoMini }"
        >
          <nav harMenu [data]="data"></nav>
        </aside>
        <main harLayoutContent>
          <ng-template #actions><span style="font-size: 13px">Actions</span></ng-template>
          <header harLayoutHeader [actions]="actions">
            <span style="display: inline-flex; align-items: center; gap: 8px">
              <button
                harButton
                class="layout-desktop-trigger"
                size="sm"
                variant="borderless"
                color="gray"
                shape="square"
                [attr.aria-label]="collapsed() ? 'Expand navigation' : 'Collapse navigation'"
                [icon]="{ element: bulletListIcon }"
                (click)="collapsed.set(!collapsed())"
              ></button>
              <strong style="font-size: 14px">Workspace</strong>
            </span>
          </header>
          <section harLayoutSection>
            <p style="margin: 0; font-size: 14px; line-height: 1.5">
              Pass
              <code>[trigger]="null"</code>
              to hide the pin control, then drive
              <code>collapsed</code>
              from a header button.
            </p>
          </section>
          <footer harLayoutFooter><span style="font-size: 12px">© HarJS</span></footer>
        </main>
      </har-layout>
    </div>
  `,
})
export class LayoutCustomTrigger {
  readonly data = data;
  readonly collapsed = signal(false);
}
