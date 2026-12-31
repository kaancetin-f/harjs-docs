import { Component } from "@angular/core";
import { HarAlert } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert],
  template: `<har-alert status="danger" [message]="message" />`,
})
export class AlertLists {
  readonly message = [
    "Fix these fields before publishing.",
    ["Title must be unique.", "Slug is already taken."],
    "Cover image is missing.",
    ["Use 1600×900 or larger.", "Keep the file under 1.5 MB."],
  ];
}
