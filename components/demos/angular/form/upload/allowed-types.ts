import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

const createImage = (name: string, fill: string) =>
  new File(
    [
      `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="100%" height="100%" fill="${fill}"/></svg>`,
    ],
    name,
    { type: "image/svg+xml", lastModified: 1 },
  );

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

@Component({
  imports: [HarUpload],
  template: `
    <har-upload
      [(files)]="files"
      text="Images only"
      multiple
      [allowedTypes]="['image/png', 'image/jpeg', 'image/svg+xml']"
    />
  `,
})
export class UploadAllowedTypes {
  readonly files = signal<File[]>([
    createImage("hero.svg", "#2563eb"),
    createFile("notes.txt", "text/plain", 420),
    createFile("brief.pdf", "application/pdf", 18_432),
  ]);
}
