import { Component, signal } from "@angular/core";
import { HarSearchField } from "@harjs/angular-ui";

@Component({
  imports: [HarSearchField],
  template: `
    <har-search-field [(value)]="query" placeholder="Search resources..." [config]="{ locale: 'en' }" />
  `,
})
export class SearchFieldBasic {
  readonly query = signal("");
}
