import { Component, signal } from "@angular/core";
import { HarFlex, HarUpload } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarUpload],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-upload [(files)]="smFiles" text="Small" size="sm" />
      <har-upload [(files)]="mdFiles" text="Medium" size="md" />
      <har-upload [(files)]="lgFiles" text="Large" size="lg" />
    </har-flex>
  `,
})
export class UploadSizes {
  readonly smFiles = signal<File[]>([]);
  readonly mdFiles = signal<File[]>([]);
  readonly lgFiles = signal<File[]>([]);
}
