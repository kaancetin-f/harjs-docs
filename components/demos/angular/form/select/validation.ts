import { Component, signal } from "@angular/core";
import { HarSelect } from "@harjs/angular-ui";
import type { Option } from "@harjs/angular-ui/types";

const options: Option[] = [
  { value: "react", text: "React" },
  { value: "vue", text: "Vue" },
  { value: "svelte", text: "Svelte" },
];

@Component({
  imports: [HarSelect],
  template: `
    <har-select
      [(value)]="value"
      placeholder="Framework"
      [options]="options"
      [validation]="value() ? undefined : { text: 'This field is required' }"
    />
  `,
})
export class SelectValidation {
  readonly options = options;
  readonly value = signal<Option | undefined>(undefined);
}
