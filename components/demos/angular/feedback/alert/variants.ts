import { Component } from "@angular/core";
import { HarAlert, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-20)" width="100%">
      @for (item of variants; track item.variant) {
        <div>
          <span
            style="display: block; margin-bottom: var(--space-8); color: var(--gray-500); font-family: var(--font-family-interface); font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase"
            >{{ item.variant }}</span
          >
          <har-alert [variant]="item.variant" status="warning" [message]="item.note" />
        </div>
      }
    </har-flex>
  `,
})
export class AlertVariants {
  readonly variants = [
    { variant: "surface", note: "Default. Soft wash and a 1px frame, same contract as Button surface." },
    { variant: "filled", note: "Solid banner. Use when the message has to stop the page." },
    { variant: "surface-borderless", note: "Same wash, no frame. Sits flush in grouped layouts." },
    { variant: "outlined", note: "Hairline frame. Quieter than surface, still a container." },
    { variant: "dashed", note: "Draft or incomplete. The frame is the signal." },
    { variant: "borderless", note: "Copy and icon only. For dense stacks." },
  ] as const;
}
