import { Component, signal } from "@angular/core";
import { HarTextEditor } from "@harjs/angular-ui";

@Component({
  imports: [HarTextEditor],
  template: `
    <har-text-editor
      [(value)]="value"
      placeholder="Release notes"
      [height]="240"
      [toolbar]="[
        'undo',
        'redo',
        'divider',
        'heading1',
        'heading2',
        'heading3',
        'divider',
        'bold',
        'italic',
        'underline',
        'strikethrough',
        'divider',
        'bulletList',
        'numberList',
        'quote',
        'divider',
        'link',
      ]"
      [config]="{ locale: 'en' }"
    />
  `,
})
export class TextEditorFormatting {
  readonly value = signal(
    '<h2>Release notes</h2><p>Select text to format it, or press <b>Ctrl/⌘ + K</b> to add a <a href="https://harjs.design">link</a>.</p><blockquote>Keep it short.</blockquote>',
  );
}
