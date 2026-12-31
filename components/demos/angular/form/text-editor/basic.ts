import { Component, signal } from "@angular/core";
import { HarTextEditor } from "@harjs/angular-ui";

@Component({
  imports: [HarTextEditor],
  template: `
    <har-text-editor [(value)]="value" placeholder="Write something" [height]="200" [config]="{ locale: 'en' }" />
  `,
})
export class TextEditorBasic {
  readonly value = signal("<p>Hello world</p>");
}
