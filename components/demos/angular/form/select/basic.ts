import { Component, signal } from "@angular/core";
import { HarSelect } from "@harjs/angular-ui";
import type { Option } from "@harjs/angular-ui/types";

const options: Option[] = [
  { value: "react", text: "React" },
  { value: "vue", text: "Vue" },
  { value: "svelte", text: "Svelte" },
  { value: "angular", text: "Angular" },
];

@Component({
  imports: [HarSelect],
  template: `
    <har-select [(value)]="value" label="Framework" placeholder="Choose a framework" required [options]="options" />
  `,
})
export class SelectBasic {
  readonly options = options;
  readonly value = signal<Option | undefined>(undefined);
}
