import { Component, signal } from "@angular/core";
import { HarSelect } from "@harjs/angular-ui";
import type { Option } from "@harjs/angular-ui/types";

const options: Option[] = [
  { value: "ts", text: "TypeScript" },
  { value: "js", text: "JavaScript" },
  { value: "py", text: "Python" },
  { value: "go", text: "Go" },
  { value: "rs", text: "Rust" },
  { value: "rb", text: "Ruby" },
  { value: "kt", text: "Kotlin" },
  { value: "sw", text: "Swift" },
];

@Component({
  imports: [HarSelect],
  template: `<har-select [(value)]="value" multiple placeholder="Languages" [options]="options" />`,
})
export class SelectMultiple {
  readonly options = options;
  readonly value = signal<Option[]>([]);
}
