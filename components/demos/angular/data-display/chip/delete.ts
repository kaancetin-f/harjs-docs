import { Component, signal } from "@angular/core";
import { HarChip, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarChip, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (tag of tags(); track tag) {
        <har-chip [text]="tag" color="blue" [config]="{ locale: 'en' }" deletable (delete)="remove(tag)" />
      }
    </har-flex>
  `,
})
export class ChipDelete {
  readonly tags = signal(["Design", "API", "Docs"]);

  remove(tag: string) {
    this.tags.set(this.tags().filter((item) => item !== tag));
  }
}
