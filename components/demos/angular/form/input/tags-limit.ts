import { Component, signal } from "@angular/core";
import { HarInputTags } from "@harjs/angular-ui";

@Component({
  imports: [HarInputTags],
  template: `
    <har-input-tags [(value)]="tags" label="Cities (up to 3)" placeholder="Add a city" [max]="3" [maxLength]="12" />
  `,
})
export class InputTagsLimit {
  readonly tags = signal<string[]>(["Istanbul", "Ankara"]);
}
