import { Component } from "@angular/core";
import { HarFlex, HarSegmentedControl } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSegmentedControl],
  template: `
    <div style="width: 100%; max-width: 456px">
      <har-flex flexDirection="column" alignItems="stretch" gap="var(--space-24)" width="100%">
        <har-segmented-control
          aria-label="Layout"
          style="width: 120px; align-self: flex-start"
          [options]="[
            {
              value: 'grid',
              icon: 'SquaresFour',
              'aria-label': 'Grid',
            },
            {
              value: 'list',
              icon: 'ListBullets',
              'aria-label': 'List',
            },
          ]"
        />
        <har-segmented-control
          aria-label="Delivery method"
          [options]="[
            { value: 'email', icon: 'Envelope', label: 'Email' },
            { value: 'push', icon: 'Bell', label: 'Push' },
          ]"
        />
      </har-flex>
    </div>
  `,
})
export class SegmentedControlIcons {}
