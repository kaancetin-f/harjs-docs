import { Component } from "@angular/core";
import { HarSearchField } from "@harjs/angular-ui";

@Component({
  imports: [HarSearchField],
  template: `<har-search-field placeholder="Search resources..." disabled />`,
})
export class SearchFieldDisabled {}
