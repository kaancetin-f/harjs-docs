import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

@Component({
  imports: [HarUpload],
  template: `
    <har-upload
      [(files)]="files"
      type="dropzone"
      text="Drop files here or click to browse"
      multiple
      [allowedTypes]="['image/png', 'image/jpeg', 'image/svg+xml', 'application/pdf']"
      [maxSize]="8"
    />
  `,
})
export class UploadDropzone {
  readonly files = signal<File[]>([]);
}
