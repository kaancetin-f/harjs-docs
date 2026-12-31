import { Component } from "@angular/core";
import { HAR_BUTTON, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HAR_BUTTON, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-start" gap="var(--space-16)">
      <har-button-action>
        <button harButton [icon]="{ element: 'Folder' }">Open details</button>
        <button harButton [icon]="{ element: 'Export' }">Share project</button>
        <button harButton [icon]="{ element: 'Front' }">Duplicate project</button>
        <button harButton color="red" [icon]="{ element: 'Trash-Fill' }">Delete project</button>
      </har-button-action>
      <har-button-action title="Actions" [_icon]="{ element: 'ChevronDown', position: 'end' }">
        <button harButton [icon]="{ element: 'Download' }">Download</button>
        <button harButton [icon]="{ element: 'Upload' }">Upload</button>
      </har-button-action>
    </har-flex>
  `,
})
export class ButtonActionBasic {}
