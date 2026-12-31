import { afterNextRender, Component } from "@angular/core";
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

const theme = {
  common: { background: "var(--primary-50)" },
  sider: {
    background: "var(--gray-800)",
    borderColor: "var(--gray-700)",
    textColor: "var(--gray-50)",
    lockButton: {
      background: "var(--gray-700)",
      color: "var(--gray-300)",
      shadow: "0 8px 24px -14px color-mix(in srgb, var(--black) 45%, transparent)",
    },
  },
  header: { background: "var(--white)", textColor: "var(--gray-900)" },
  content: { background: "var(--gray-50)" },
  footer: { background: "var(--white)", textColor: "var(--gray-500)" },
};

const menuTheme = {
  selected: {
    color: "var(--white)",
    backgroundColor: "var(--primary-600)",
    ringColor: "color-mix(in srgb, var(--primary-600) 35%, transparent)",
  },
};

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutFooter, HarLayoutHeader, HarLayoutSection, HarLayoutSider, HarMenu],
  template: `
    <div class="layout-demo" style="height: 320px">
      <har-layout name="docs-layout-theme" [theme]="theme">
        <ng-template #logo><img src="/logo.svg" alt="" width="22" height="28" /></ng-template>
        <ng-template #logoMini><img src="/logo.svg" alt="" width="18" height="22" /></ng-template>
        <aside harLayoutSider footer="v1.0.0" [logo]="{ default: logo, mini: logoMini }">
          <nav harMenu [data]="data" [theme]="menuTheme"></nav>
        </aside>
        <main harLayoutContent>
          <ng-template #actions><span style="font-size: 13px">Actions</span></ng-template>
          <header harLayoutHeader [actions]="actions"><strong style="font-size: 14px">Workspace</strong></header>
          <section harLayoutSection>
            <p style="margin: 0; font-size: 14px; line-height: 1.5">
              Page content lives in <code>Layout.Section</code>. Theme tokens cascade from the root <code>Layout</code> via CSS
              variables.
            </p>
          </section>
          <footer harLayoutFooter><span style="font-size: 12px">© HarJS</span></footer>
        </main>
      </har-layout>
    </div>
  `,
})
export class LayoutTheme {
  readonly data = data;
  readonly theme = theme;
  readonly menuTheme = menuTheme;

  constructor() {
    afterNextRender(() => {
      sessionStorage.setItem("selected-menu-item", "dashboard");
      window.dispatchEvent(new Event("selectedMenuItem"));
    });
  }
}
