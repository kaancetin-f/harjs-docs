import { Component } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarPopover } from "@harjs/angular-ui";

const notes = [
  "Coverage is 94% and the bundle is in budget.",
  "Staging is two commits behind main.",
  "The changelog still needs the migration note.",
  "QA wants a pass on the empty states before we promote.",
  "Docs should mention the new Spinner in the feedback section.",
];

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarPopover],
  template: `
    <ng-template #content>
      <har-flex flexDirection="column" gap="var(--space-8)">
        @for (note of notes; track note) {
          <p harParagraph size="sm">{{ note }}</p>
        }
      </har-flex>
    </ng-template>
    <har-popover title="Review notes" [content]="content">
      <button harButton variant="outlined" color="primary">Open notes</button>
    </har-popover>
  `,
})
export class PopoverLongContent {
  readonly notes = notes;
}
