import { Component, signal } from "@angular/core";
import { HarChip, HarSelect } from "@harjs/angular-ui";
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
  imports: [HarChip, HarSelect],
  template: `
    <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%">
      <har-select [(value)]="value" multiple selectionCount placeholder="Languages" [options]="options" />
      @if (value().length > 0) {
        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem">
          @for (option of value(); track option.value) {
            <har-chip
              [text]="option.text"
              variant="filled"
              color="gray"
              size="sm"
              [border]="{ radius: 'full' }"
              deletable
              (delete)="handleDelete(option)"
            />
          }
        </div>
      }
    </div>
  `,
})
export class SelectSelectionCount {
  readonly options = options;
  readonly value = signal<Option[]>([]);

  handleDelete(option: Option) {
    this.value.update((value) => value.filter((item) => item.value !== option.value));
  }
}
