import { Component } from "@angular/core";
import { HAR_BUTTON, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HAR_BUTTON, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-start" gap="var(--space-24)">
      <har-button-split [icon]="{ element: 'Floppy-Fill' }">
        Save draft
        <button harButton [icon]="{ element: 'Front' }">Save a copy</button>
        <button harButton [icon]="{ element: 'Folder' }">Save to folder</button>
        <button harButton [icon]="{ element: 'Download' }">Export</button>
      </har-button-split>
      <har-button-split variant="filled" color="primary">
        Publish
        <button harButton>Publish later</button>
        <button harButton>Schedule</button>
      </har-button-split>
    </har-flex>
  `,
})
export class ButtonSplitBasic {}
