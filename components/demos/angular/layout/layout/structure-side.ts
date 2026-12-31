import { Component } from "@angular/core";
import {
  HarLayout,
  HarLayoutContent,
  HarLayoutFooter,
  HarLayoutHeader,
  HarLayoutSection,
  HarLayoutSider,
} from "@harjs/angular-ui";

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutFooter, HarLayoutHeader, HarLayoutSection, HarLayoutSider],
  template: `
    <div class="layout-structure-frame">
      <har-layout
        class="is-wireframe"
        name="docs-struct-sider-app"
        [siderWidth]="96"
        [collapsedWidth]="96"
        [headerHeight]="44"
      >
        <aside harLayoutSider [collapsible]="false">Sider</aside>
        <har-layout>
          <header harLayoutHeader>Header</header>
          <main harLayoutContent><section harLayoutSection fullWidth>Content</section></main>
          <footer harLayoutFooter>Footer</footer>
        </har-layout>
      </har-layout>
    </div>
  `,
})
export class LayoutStructureSide {}
