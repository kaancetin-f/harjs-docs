import { Component } from "@angular/core";
import { HarSearchField } from "@harjs/angular-ui";

@Component({
  imports: [HarSearchField],
  template: `
    <!-- ⌘K / Ctrl+K kısayolu gerçekten çalışsın diye alanı odaklar -->
    <div (window:keydown)="handleKeyDown($event, field)">
      <har-search-field #field placeholder="Search resources..." [shortcut]="['⌘', 'K']" />
    </div>
  `,
})
export class SearchFieldShortcut {
  handleKeyDown(event: KeyboardEvent, field: HarSearchField) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      field.focus();
    }
  }
}
