import { Component, signal } from "@angular/core";
import { HarTabs } from "@harjs/angular-ui";

@Component({
  imports: [HarTabs],
  template: `<har-tabs name="docs-tabs-closable" [tabs]="tabs()" (close)="handleClose($event)" />`,
})
export class TabsClosable {
  readonly tabs = signal([
    { title: "Design", content: "Design notes.", config: { canBeClosed: true } },
    { title: "API", content: "Endpoint draft.", config: { canBeClosed: true } },
    { title: "Docs", content: "Documentation outline.", config: { canBeClosed: true } },
  ]);

  handleClose(index: number) {
    this.tabs.set(this.tabs().filter((_, order) => order !== index));
  }
}
