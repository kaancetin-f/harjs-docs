import { Component } from "@angular/core";
import { HarTreeView } from "@harjs/angular-ui";

type Page = { id: string; title: string; href?: string; subitems?: Page[] };

const tasks: Page[] = [
  {
    id: "ask",
    title: "Ask the user something",
    subitems: [
      { id: "input", title: "Input", href: "/docs/angular/components/form/input" },
      { id: "date-picker", title: "Date Picker", href: "/docs/angular/components/form/date-picker" },
      { id: "upload", title: "Upload", href: "/docs/angular/components/form/upload" },
    ],
  },
  {
    id: "tell",
    title: "Tell the user something",
    subitems: [
      { id: "alert", title: "Alert", href: "/docs/angular/components/feedback/alert" },
      { id: "notification", title: "Notification", href: "/docs/angular/components/feedback/notification" },
    ],
  },
];

@Component({
  imports: [HarTreeView],
  template: `
    <ng-template #renderItem let-item>
      @if (item.href) {
        <a [href]="item.href" target="_blank" rel="noreferrer" tabindex="-1">{{ item.title }}</a>
      } @else {
        {{ item.title }}
      }
    </ng-template>
    <har-tree-view
      [data]="tasks"
      [itemKey]="itemKey"
      defaultExpanded
      [config]="{ title: 'Which component do I need?', locale: 'en' }"
      [renderItem]="renderItem"
    />
  `,
})
export class TreeViewLinks {
  readonly tasks = tasks;
  readonly itemKey = (item: Page) => item.id;
}
