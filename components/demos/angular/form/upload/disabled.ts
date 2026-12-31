import { Component, signal } from "@angular/core";
import { HarFlex, HarUpload } from "@harjs/angular-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

@Component({
  imports: [HarFlex, HarUpload],
  template: `
    <har-flex flexDirection="column" gap="var(--space-24)" width="100%">
      <har-upload [(files)]="emptyFiles" text="Upload files" disabled />
      <har-upload [(files)]="files" text="Upload files" multiple disabled />
    </har-flex>
  `,
})
export class UploadDisabled {
  readonly emptyFiles = signal<File[]>([]);
  readonly files = signal<File[]>([
    createFile("locked.pdf", "application/pdf", 18_432),
    createFile("photo.png", "image/png", 32_768),
  ]);
}
