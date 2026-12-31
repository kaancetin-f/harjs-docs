import { Component, signal } from "@angular/core";
import { HarInputTags } from "@harjs/angular-ui";

@Component({
  imports: [HarInputTags],
  template: `
    <har-input-tags
      [(value)]="keywords"
      label="Keywords"
      placeholder="Type and leave the field"
      [config]="{ blur: 'add', delimiter: ';' }"
    />
  `,
})
export class InputTagsBlur {
  readonly keywords = signal<string[]>(["design system"]);
}
