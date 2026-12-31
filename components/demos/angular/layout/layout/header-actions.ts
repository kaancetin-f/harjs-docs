import { Component } from "@angular/core";
import {
  HarButton,
  HarFlex,
  HarIcon,
  HarInput,
  HarInputIcon,
  HarLayout,
  HarLayoutContent,
  HarLayoutFooter,
  HarLayoutHeader,
  HarLayoutSection,
  HarLayoutSider,
  HarMenu,
  HarParagraph,
  HarPopover,
} from "@harjs/angular-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: "Front" as const },
  { key: "projects", render: "Projects", icon: "Document" as const },
  { key: "settings", render: "Settings", icon: "Filter" as const },
];

const NOTIFICATIONS = [
  { id: "brief", title: "Lina approved the Q3 brief", time: "2m ago", unread: true },
  { id: "deploy", title: "Staging deploy finished", time: "1h ago", unread: true },
  { id: "comment", title: "New comment on Atlas", time: "Yesterday", unread: false },
];

@Component({
  imports: [
    HarButton,
    HarFlex,
    HarIcon,
    HarInput,
    HarInputIcon,
    HarLayout,
    HarLayoutContent,
    HarLayoutFooter,
    HarLayoutHeader,
    HarLayoutSection,
    HarLayoutSider,
    HarMenu,
    HarParagraph,
    HarPopover,
    ],
  template: `
    <ng-template #magnifyingGlassIcon>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="4.25" stroke="currentColor" stroke-width="1.5" />
        <path d="M10.5 10.5 13.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    </ng-template>
    <ng-template #inboxIcon><svg harIcon="Inbox-Fill" [size]="16" fill="currentColor" /></ng-template>
    <ng-template #filterIcon><svg harIcon="Filter" [size]="14" fill="currentColor" /></ng-template>
    <ng-template #exportIcon><svg harIcon="Export" [size]="14" fill="currentColor" /></ng-template>
    <div class="layout-demo" style="height: 320px">
      <har-layout name="docs-layout-header-actions">
        <ng-template #logo><img src="/logo.svg" alt="" width="22" height="28" /></ng-template>
        <ng-template #logoMini><img src="/logo.svg" alt="" width="18" height="22" /></ng-template>
        <aside harLayoutSider footer="v1.0.0" [logo]="{ default: logo, mini: logoMini }">
          <nav harMenu [data]="data"></nav>
        </aside>
        <main harLayoutContent>
          <ng-template #actions>
            <div class="layout-header-toolbar">
              <div class="layout-header-search-button">
                <ng-template #content>
                  <har-input size="sm" placeholder="Search projects…" aria-label="Search projects">
<har-input-icon position="start">
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
<circle cx="7" cy="7" r="4.25" stroke="currentColor" stroke-width="1.5" />
<path d="M10.5 10.5 13.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
</svg>
</har-input-icon>
</har-input>
                </ng-template>
                <har-popover title="Search" [content]="content">
                  <button
                    harButton
                    size="sm"
                    variant="borderless"
                    color="gray"
                    shape="square"
                    aria-label="Search projects"
                    [icon]="{ element: magnifyingGlassIcon }"
                  ></button>
                </har-popover>
              </div>
              <div class="layout-header-notify">
                <ng-template #content2>
                  <har-flex flexDirection="column">
                    @for (item of notifications; track item.id) {
                      <div
                        style="display: flex; gap: 8px; padding: 8px 0"
                        [style.border-top]="$first ? null : '1px solid light-dark(var(--gray-200), var(--gray-800))'"
                      >
                        <span
                          aria-hidden="true"
                          style="width: 6px; height: 6px; margin-top: 6px; border-radius: 50%; flex-shrink: 0"
                          [style.background]="item.unread ? 'var(--blue-500)' : 'transparent'"
                        ></span>
                        <div style="min-width: 0">
                          <p harParagraph size="sm" style="margin: 0">{{ item.title }}</p>
                          <p harParagraph size="xs" color="gray-600" style="margin: 0">{{ item.time }}</p>
                        </div>
                      </div>
                    }
                  </har-flex>
                </ng-template>
                <har-popover title="Notifications" [content]="content2">
                  <button
                    harButton
                    size="sm"
                    variant="borderless"
                    color="gray"
                    shape="square"
                    aria-label="Open notifications"
                    [icon]="{ element: inboxIcon }"
                  ></button>
                </har-popover>
                <span class="layout-header-notify-dot" aria-hidden="true"></span>
              </div>
              <ng-template #content3>
                <har-flex flexDirection="column" gap="var(--space-8)">
                  <p harParagraph size="sm" color="gray-600" style="margin: 0">kaan&#64;harjs.design</p>
                  <button
                    harButton
                    align="left"
                    size="sm"
                    variant="borderless"
                    color="gray"
                    fullWidth
                    [icon]="{
                      element: filterIcon,
                      position: 'start',
                    }"
                  >
                    Settings
                  </button>
                  <button
                    harButton
                    align="left"
                    size="sm"
                    variant="borderless"
                    color="gray"
                    fullWidth
                    [icon]="{
                      element: exportIcon,
                      position: 'start',
                    }"
                  >
                    Sign out
                  </button>
                </har-flex>
              </ng-template>
              <har-popover title="Kaan" [content]="content3">
                <button harButton size="sm" shape="circle" color="primary" aria-label="Open account menu">KA</button>
              </har-popover>
            </div>
          </ng-template>
          <header harLayoutHeader [actions]="actions">
            <strong style="font-size: 14px">Workspace</strong>
            <div class="layout-header-search">
              <har-input size="sm" placeholder="Search projects…" aria-label="Search projects">
<har-input-icon position="start">
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
<circle cx="7" cy="7" r="4.25" stroke="currentColor" stroke-width="1.5" />
<path d="M10.5 10.5 13.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
</svg>
</har-input-icon>
</har-input>
            </div>
          </header>
          <section harLayoutSection>
            <p style="margin: 0; font-size: 14px; line-height: 1.5">
              Search jumps to a project. The inbox lists mentions and deploys. The avatar opens account settings.
            </p>
          </section>
          <footer harLayoutFooter><span style="font-size: 12px">© HarJS</span></footer>
        </main>
      </har-layout>
    </div>
  `,
})
export class LayoutHeaderActions {
  readonly data = data;
  readonly notifications = NOTIFICATIONS;
}
