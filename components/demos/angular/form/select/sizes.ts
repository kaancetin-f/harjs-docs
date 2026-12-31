import { Component, signal } from "@angular/core";
import { HarFlex, HarSelect } from "@harjs/angular-ui";
import type { Option } from "@harjs/angular-ui/types";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

const options: Option[] = [
  { value: "react", text: "React" },
  { value: "vue", text: "Vue" },
  { value: "svelte", text: "Svelte" },
];

@Component({
  imports: [HarFlex, HarSelect],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      @for (size of sizes; track size) {
        <har-select [value]="values()[size]"
          (valueChange)="handleChange(size, $event)" [size]="size" [placeholder]="size" [options]="options" />
      }
    </har-flex>
  `,
})
export class SelectSizes {
  readonly sizes = sizes;
  readonly options = options;
  readonly values = signal<Record<string, Option | undefined>>({});

  handleChange(size: string, value: Option | undefined) {
    this.values.update((values) => ({ ...values, [size]: value }));
  }
}
