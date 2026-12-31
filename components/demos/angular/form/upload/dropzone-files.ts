import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

const createImage = (name: string, fill: string) =>
  new File(
    [
      `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="100%" height="100%" fill="${fill}"/><text x="50%" y="50%" fill="white" text-anchor="middle" dy=".3em" font-family="sans-serif" font-size="28">${name}</text></svg>`,
    ],
    name,
    { type: "image/svg+xml", lastModified: 1 },
  );

@Component({
  imports: [HarUpload],
  template: `
    <har-upload
      [(files)]="files"
      type="dropzone"
      text="Drop images here or click to browse"
      multiple
      [allowedTypes]="['image/png', 'image/jpeg', 'image/svg+xml']"
    />
  `,
})
export class UploadDropzoneFiles {
  readonly files = signal<File[]>([
    createImage("hero.svg", "#2563eb"),
    createImage("poster.svg", "#7c3aed"),
    createImage("banner.svg", "#0f766e"),
  ]);
}
