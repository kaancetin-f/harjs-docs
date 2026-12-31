import { Component } from "@angular/core";
import { HarBox, HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBox, HarButton, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-box direction="flex-start">
        <button harButton size="sm">Start</button>
        <button harButton size="sm" variant="outlined">Group</button>
      </har-box>
      <har-box direction="center">
        <button harButton size="sm">Center</button>
        <button harButton size="sm" variant="outlined">Group</button>
      </har-box>
      <har-box direction="flex-end">
        <button harButton size="sm">End</button>
        <button harButton size="sm" variant="outlined">Group</button>
      </har-box>
    </har-flex>
  `,
})
export class GridSystemBox {}
