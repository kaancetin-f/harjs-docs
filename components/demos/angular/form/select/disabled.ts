import { Component } from "@angular/core";
import { HarFlex, HarSelect } from "@harjs/angular-ui";
import type { Option } from "@harjs/angular-ui/types";

const options: Option[] = [
  { value: "a", text: "Option A" },
  { value: "b", text: "Option B" },
];

@Component({
  imports: [HarFlex, HarSelect],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-select placeholder="Disabled" [options]="options" disabled />
      <har-select placeholder="Disabled with value" [options]="options" [value]="options[0]" disabled />
    </har-flex>
  `,
})
export class SelectDisabled {
  readonly options = options;
}
