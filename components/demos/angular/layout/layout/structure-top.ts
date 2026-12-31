import { Component } from "@angular/core";
import { HarLayout, HarLayoutContent, HarLayoutFooter, HarLayoutHeader, HarLayoutSection } from "@harjs/angular-ui";

@Component({
  imports: [HarLayout, HarLayoutContent, HarLayoutFooter, HarLayoutHeader, HarLayoutSection],
  template: `
    <div class="layout-structure-frame">
      <har-layout class="is-wireframe" [headerHeight]="44">
        <header harLayoutHeader>Header</header>
        <main harLayoutContent><section harLayoutSection fullWidth>Content</section></main>
        <footer harLayoutFooter>Footer</footer>
      </har-layout>
    </div>
  `,
})
export class LayoutStructureTop {}
