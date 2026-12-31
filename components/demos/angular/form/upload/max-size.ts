import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

@Component({
  imports: [HarUpload],
  template: `
    <har-upload
      [(files)]="files"
      text="Images up to 1MB"
      multiple
      [allowedTypes]="['image/png', 'image/jpeg', 'image/svg+xml']"
      [maxSize]="1"
    />
  `,
})
export class UploadMaxSize {
  readonly files = signal<File[]>([
    createFile("avatar.png", "image/png", 48_128),
    createFile("huge-photo.png", "image/png", Math.ceil(1.2 * 1024 * 1024)),
  ]);
}
