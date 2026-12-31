import { Component, signal } from "@angular/core";
import { HarInputTags } from "@harjs/angular-ui";

@Component({
  imports: [HarInputTags],
  template: `
    <har-input-tags [(value)]="tags" label="Skills" placeholder="Add a skill" [config]="{ editable: true }" />
  `,
})
export class InputTags {
  readonly tags = signal<string[]>(["Angular", "TypeScript"]);
}
