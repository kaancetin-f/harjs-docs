import { Component, signal } from "@angular/core";
import { HarUpload } from "@harjs/angular-ui";
import type { UploadRequestOption } from "@harjs/angular-ui/types";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const handleRequest = ({ file, onProgress, onSuccess, onError }: UploadRequestOption) => {
  let percent = 0;
  const timer = window.setInterval(() => {
    percent += 8;

    if (file.name.includes("fail") && percent >= 40) {
      window.clearInterval(timer);
      onError(new Error("Upload failed"));
      return;
    }

    onProgress(percent);

    if (percent >= 100) {
      window.clearInterval(timer);
      onSuccess();
    }
  }, 160);
};

@Component({
  imports: [HarUpload],
  template: `<har-upload [(files)]="files" text="Upload files" multiple [request]="handleRequest" />`,
})
export class UploadProgress {
  readonly files = signal<File[]>([
    createFile("q3-brief.pdf", "application/pdf", 184_320),
    createFile("brand.png", "image/png", 48_128),
    createFile("invoice-fail.pdf", "application/pdf", 22_016),
  ]);
  readonly handleRequest = handleRequest;
}
