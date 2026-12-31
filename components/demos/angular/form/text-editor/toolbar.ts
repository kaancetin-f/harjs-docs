import { Component, signal } from "@angular/core";
import { HarTextEditor } from "@harjs/angular-ui";

@Component({
  imports: [HarTextEditor],
  template: `
    <har-text-editor
      [(value)]="value"
      placeholder="Notes"
      [height]="160"
      [toolbar]="false"
      [config]="{ locale: 'en' }"
    />
  `,
})
export class TextEditorToolbar {
  readonly value = signal("<p>Notes without formatting tools.</p>");
}
