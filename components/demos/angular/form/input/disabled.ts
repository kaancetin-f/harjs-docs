import { Component } from "@angular/core";
import { HarFlex, HarInput } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarInput],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-input placeholder="Disabled" disabled />
      <har-input placeholder="Disabled value" value="Read only value" disabled />
    </har-flex>
  `,
})
export class InputDisabled {}
