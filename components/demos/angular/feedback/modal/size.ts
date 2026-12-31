import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarModal, HarParagraph } from "@harjs/angular-ui";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl", "full"] as const;

@Component({
  imports: [HarButton, HarFlex, HarModal, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      @for (value of sizes; track value) {
        <button
          harButton
          [variant]="size() === value ? 'filled' : 'outlined'"
          color="primary"
          (click)="handleSelect(value)"
        >
          {{ value[0].toUpperCase() + value.slice(1) }}
        </button>
      }
      <har-modal [(open)]="open" [title]="'Size ' + size()" [size]="size()">
        <p harParagraph>
          \`size\` sets the dialog width. Default is \`lg\` (640px). \`xs\` is 320px; \`2xl\` is 1200px. \`full\` fills
          the viewport.
        </p>
      </har-modal>
    </har-flex>
  `,
})
export class ModalSize {
  readonly sizes = SIZES;
  readonly open = signal(false);
  readonly size = signal<(typeof SIZES)[number]>("md");

  handleSelect(value: (typeof SIZES)[number]) {
    this.size.set(value);
    this.open.set(true);
  }
}
