import { Component, signal } from "@angular/core";
import { HarFlex, HarUpload } from "@harjs/angular-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const createSamples = () => [
  createFile("cover.png", "image/png", 32_768),
  createFile("spec.pdf", "application/pdf", 18_432),
];

@Component({
  imports: [HarFlex, HarUpload],
  template: `
    <har-flex flexDirection="column" gap="var(--space-24)" width="100%">
      <har-upload [(files)]="columnFiles" text="Column" multiple direction="column" />
      <har-upload [(files)]="rowFiles" text="Row" multiple direction="row" />
    </har-flex>
  `,
})
export class UploadDirection {
  readonly columnFiles = signal<File[]>(createSamples());
  readonly rowFiles = signal<File[]>(createSamples());
}
