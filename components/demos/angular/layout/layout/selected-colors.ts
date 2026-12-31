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
  selected: {
    color: "var(--white)",
    backgroundColor: "var(--blue-600)",
    ringColor: "color-mix(in srgb, var(--blue-600) 25%, transparent)",
  },
};

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutFooter, HarLayoutHeader, HarLayoutSection, HarLayoutSider, HarMenu],
  template: `
    <div class="layout-demo" style="height: 320px">
      <har-layout
        name="docs-layout-selected-colors"
        [theme]="{
          sider: {
            background: 'var(--color-background-default)',
            borderColor: 'light-dark(var(--gray-200), var(--gray-800))',
          },
        }"
      >
        <ng-template #logo><img src="/logo.svg" alt="" width="22" height="28" /></ng-template>
        <ng-template #logoMini><img src="/logo.svg" alt="" width="18" height="22" /></ng-template>
        <aside harLayoutSider footer="v1.0.0" [logo]="{ default: logo, mini: logoMini }">
          <nav harMenu [data]="data" [theme]="theme"></nav>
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
export class LayoutSelectedColors {
  readonly data = data;
  readonly theme = theme;

  constructor() {
    afterNextRender(() => {
      sessionStorage.setItem("selected-menu-item", "dashboard");
      window.dispatchEvent(new Event("selectedMenuItem"));
    });
  }
}
