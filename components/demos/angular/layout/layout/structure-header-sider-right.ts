import { Component } from "@angular/core";
import { HarLayout, HarLayoutContent, HarLayoutHeader, HarLayoutSection, HarLayoutSider } from "@harjs/angular-ui";

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutHeader, HarLayoutSection, HarLayoutSider],
  template: `
    <div class="layout-structure-frame">
      <har-layout
        class="is-wireframe"
        name="docs-struct-header-sider-right"
        [siderWidth]="96"
        [collapsedWidth]="96"
        [headerHeight]="44"
      >
        <header harLayoutHeader>Header</header>
        <har-layout>
          <main harLayoutContent><section harLayoutSection fullWidth>Content</section></main>
          <aside harLayoutSider position="right" [collapsible]="false">Sider</aside>
        </har-layout>
      </har-layout>
    </div>
  `,
})
export class LayoutStructureHeaderSiderRight {}
