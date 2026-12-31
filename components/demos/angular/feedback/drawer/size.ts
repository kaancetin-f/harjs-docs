import { Component, signal } from "@angular/core";
import { HarButton, HarDrawer, HarFlex, HarParagraph } from "@harjs/angular-ui";

const SIZES = ["sm", "md", "lg", "2xl", "full"] as const;

@Component({
  imports: [HarButton, HarDrawer, HarFlex, HarParagraph],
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
      <har-drawer [(open)]="open" [title]="'Size ' + size()" [size]="size()">
        <p harParagraph>
          \`size\` sets the panel width. \`sm\` through \`2xl\` are fixed. \`3xl\`–\`full\` are viewport percentages.
        </p>
      </har-drawer>
    </har-flex>
  `,
})
export class DrawerSize {
  readonly sizes = SIZES;
  readonly open = signal(false);
  readonly size = signal<(typeof SIZES)[number]>("md");

  handleSelect(value: (typeof SIZES)[number]) {
    this.size.set(value);
    this.open.set(true);
  }
}
