import { Component } from "@angular/core";
import { HarFlex, HarInput, HarInputAddonAfter, HarInputAddonBefore } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarInput, HarInputAddonAfter, HarInputAddonBefore],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-input placeholder="website">
        <har-input-addon-before>https://</har-input-addon-before>
        <har-input-addon-after>.com</har-input-addon-after>
      </har-input>
      <har-input placeholder="Amount"><har-input-addon-before>₺</har-input-addon-before></har-input>
      <har-input placeholder="username"><har-input-addon-after>&#64;harjs.design</har-input-addon-after></har-input>
    </har-flex>
  `,
})
export class InputAddons {}
