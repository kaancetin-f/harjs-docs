import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";

@Component({
  imports: [HarUpload],
  template: `<har-upload [(files)]="files" text="Upload files" multiple />`,
})
export class UploadBasic {
  readonly files = signal<File[]>([]);
}
