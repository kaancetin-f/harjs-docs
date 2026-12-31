import { Component } from "@angular/core";
import { HarFlex, HarIcon, HarInput, HarInputIcon } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarIcon, HarInput, HarInputIcon],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-input placeholder="Search">
        <har-input-icon position="start"><svg harIcon="MagnifyingGlass" [size]="16" /></har-input-icon>
      </har-input>
      <har-input placeholder="Email">
        <har-input-icon position="start"><svg harIcon="Envelope" [size]="16" /></har-input-icon>
      </har-input>
    </har-flex>
  `,
})
export class InputIcons {}
