import { Component, signal } from "@angular/core";
import { HarFlex, HarInputFormattedDecimal } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarInputFormattedDecimal],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-input-formatted-decimal [(value)]="amount" locale="tr-TR" placeholder="Amount" />
      <har-input-formatted-decimal
        [(value)]="price"
        locale="tr-TR"
        placeholder="Price"
        [digits]="{ minimum: 2, maximum: 2 }"
      />
    </har-flex>
  `,
})
export class InputFormattedDecimal {
  readonly amount = signal("");
  readonly price = signal("");
}
