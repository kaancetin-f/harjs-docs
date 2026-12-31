import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

@Component({
  imports: [HarUpload],
  template: `
    <har-upload
      [(files)]="files"
      text="Upload a document"
      multiple
      [validation]="files().length === 0 ? { text: 'At least one file is required' } : undefined"
    />
  `,
})
export class UploadValidation {
  readonly files = signal<File[]>([]);
}
