import { Component } from "@angular/core";
import { HarButton, HarButtonGroup, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarButtonGroup, HarFlex],
  template: `
    <har-flex flexDirection="column" alignItems="flex-start" gap="var(--space-24)">
      <har-button-group aria-label="Document actions">
        <button harButton [icon]="{ element: 'Floppy-Fill' }">Save draft</button>
        <button harButton [icon]="{ element: 'Export' }">Share</button>
        <button harButton shape="square" aria-label="More options" [icon]="{ element: 'DotsThree' }"></button>
      </har-button-group>
      <har-button-group aria-label="Page actions">
        <button harButton [icon]="{ element: 'CaretLeft' }">Previous</button>
        <button harButton [icon]="{ element: 'CaretRight', position: 'end' }">Next</button>
      </har-button-group>
      <har-button-group aria-label="Paragraph alignment actions">
        <button harButton shape="square" aria-label="Align left" [icon]="{ element: 'TextAlingLeft' }"></button>
        <button harButton shape="square" aria-label="Align center" [icon]="{ element: 'TextAlingCenter' }"></button>
        <button harButton shape="square" aria-label="Align right" [icon]="{ element: 'TextAlingRight' }"></button>
      </har-button-group>
    </har-flex>
  `,
})
export class ButtonGroupBasic {}
