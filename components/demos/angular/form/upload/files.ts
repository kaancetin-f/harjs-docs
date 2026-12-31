import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

@Component({
  imports: [HarUpload],
  template: `<har-upload [(files)]="files" text="Upload files" multiple />`,
})
export class UploadFiles {
  readonly files = signal<File[]>([
    createFile("q3-brief.pdf", "application/pdf", 184_320),
    createFile(
      "brand-guidelines.docx",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      96_256,
    ),
    createFile("notes.txt", "text/plain", 420),
  ]);
}
