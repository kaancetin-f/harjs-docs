import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarInput, HarInputAddonAfter, HarInputAddonBefore, HarSelect } from "@harjs/angular-ui";
import type { Option } from "@harjs/angular-ui/types";

const protocols: Option[] = [
  { value: "https", text: "https://" },
  { value: "http", text: "http://" },
];

const currencies: Option[] = [
  { value: "TRY", text: "TRY" },
  { value: "USD", text: "USD" },
  { value: "EUR", text: "EUR" },
];

const units: Option[] = [
  { value: "kg", text: "kg" },
  { value: "lb", text: "lb" },
  { value: "g", text: "g" },
];

@Component({
  imports: [HarButton, HarFlex, HarInput, HarInputAddonAfter, HarInputAddonBefore, HarSelect],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-input placeholder="harjs.design">
        <har-input-addon-before>
          <har-select
            [(value)]="protocol"
            variant="outlined"
            color="gray"
            [options]="protocols"
            [config]="{ clear: false }"
            style="width: 118px"
          />
        </har-input-addon-before>
        <har-input-addon-after><button harButton color="primary">Go</button></har-input-addon-after>
      </har-input>
      <har-input placeholder="Amount">
        <har-input-addon-before>
          <har-select
            [(value)]="currency"
            variant="outlined"
            color="gray"
            [options]="currencies"
            [config]="{ clear: false }"
            style="width: 120px"
          />
        </har-input-addon-before>
      </har-input>
      <har-input placeholder="Weight">
        <har-input-addon-after>
          <har-select
            [(value)]="unit"
            variant="outlined"
            color="gray"
            [options]="units"
            [config]="{ clear: false }"
            style="width: 108px"
          />
        </har-input-addon-after>
      </har-input>
    </har-flex>
  `,
})
export class InputAddonSelect {
  readonly protocols = protocols;
  readonly currencies = currencies;
  readonly units = units;
  readonly protocol = signal<Option | undefined>(protocols[0]);
  readonly currency = signal<Option | undefined>(currencies[0]);
  readonly unit = signal<Option | undefined>(units[0]);
}
