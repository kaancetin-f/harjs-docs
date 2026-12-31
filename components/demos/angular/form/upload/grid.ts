import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

@Component({
  imports: [HarUpload],
  template: `<har-upload [(files)]="files" type="grid" text="Upload files" multiple />`,
})
export class UploadGrid {
  readonly files = signal<File[]>([
    createFile("hero.png", "image/png", 48_128),
    createFile("invoice.pdf", "application/pdf", 22_016),
    createFile("logo.svg", "image/svg+xml", 1_280),
    createFile("archive.zip", "application/zip", 512_000),
  ]);
}
