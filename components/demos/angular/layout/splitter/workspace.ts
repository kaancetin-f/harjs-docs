import { Component } from "@angular/core";
import { HarIcon, HarSplitter, HarSplitterPanel, HarTabs, HarTreeView } from "@harjs/angular-ui";

type File = { id: string; title: string; subitems?: File[] };

const files: File[] = [
  {
    id: "src",
    title: "src",
    subitems: [
      { id: "app", title: "App.tsx" },
      { id: "index", title: "index.tsx" },
    ],
  },
  { id: "package", title: "package.json" },
];

const code = `export function greet(name: string) {
  return "Hello " + name;
}`;

const codeStyle = "margin: 0; padding: 16px; font-size: 13px";

@Component({
  imports: [HarIcon, HarSplitter, HarSplitterPanel, HarTabs, HarTreeView],
  template: `
    <har-splitter style="height: 400px" [config]="{ locale: 'en' }">
      <har-splitter-panel [config]="{ defaultSize: '200px', minSize: '140px', collapsible: true }">
        <div style="padding: 12px">
          <ng-template #renderItem let-item let-group="group">
            <svg [harIcon]="group ? 'Folder' : 'FileCode'" />
            {{ item.title }}
          </ng-template>
          <har-tree-view
            size="sm"
            [data]="files"
            [itemKey]="itemKey"
            defaultExpanded
            value="app"
            [config]="{ locale: 'en' }"
            [renderItem]="renderItem"
          />
        </div>
      </har-splitter-panel>
      <har-splitter-panel [config]="{ minSize: 30 }">
        <har-splitter orientation="vertical" variant="borderless" [config]="{ locale: 'en' }">
          <har-splitter-panel [config]="{ defaultSize: 65, minSize: 20 }">
            <pre [style]="codeStyle">{{ code }}</pre>
          </har-splitter-panel>
          <har-splitter-panel [config]="{ minSize: 25, collapsible: true }">
            <ng-template #content let-index="index">
              @if (index === 0) {
                <pre [style]="codeStyle">$ npm run dev</pre>
              } @else {
                <div style="padding: 16px">No problems found.</div>
              }
            </ng-template>
            <har-tabs
              name="splitter-workspace"
              [tabs]="[{ title: 'Terminal' }, { title: 'Problems' }]"
              [content]="content"
            />
          </har-splitter-panel>
        </har-splitter>
      </har-splitter-panel>
    </har-splitter>
  `,
})
export class SplitterWorkspace {
  readonly files = files;
  readonly code = code;
  readonly codeStyle = codeStyle;
  readonly itemKey = (item: File) => item.id;
}
