import { Component } from "@angular/core";
import { HarAlert, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      <har-alert
        status="information"
        message="config.bar true puts a 3px start rail on the default surface."
        [config]="{ bar: true }"
      />
      <har-alert
        status="success"
        message="side end. The rail follows writing direction."
        [config]="{ bar: { side: 'end' } }"
      />
      <har-alert
        status="warning"
        message="side top, size 4. Thicker than the default stroke-3 rail."
        [config]="{ bar: { side: 'top', size: '4' } }"
      />
      <har-alert
        status="danger"
        message="side bottom, size 2. Pair any side with a stroke token."
        [config]="{ bar: { side: 'bottom', size: '2' } }"
      />
    </har-flex>
  `,
})
export class AlertBar {}
