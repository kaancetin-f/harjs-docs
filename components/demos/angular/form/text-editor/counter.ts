import { Component, signal } from "@angular/core";
import { HarTextEditor } from "@harjs/angular-ui";

@Component({
  imports: [HarTextEditor],
  template: `
    <har-text-editor
      [(value)]="value"
      placeholder="Summary"
      [height]="160"
      [config]="{ counter: { max: 120 }, locale: 'en' }"
    />
  `,
})
export class TextEditorCounter {
  readonly value = signal("<p>A short summary of the task.</p>");
}
