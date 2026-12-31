import { Component, signal } from "@angular/core";
import { HarFlex, HarSwitch, HarToggleTip } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSwitch, HarToggleTip],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-16)">
      <!-- close.outside kapalı: Switch'e basmak paneli önce kapatıp sonra yeniden açmasın -->
      <har-toggle-tip
        [(open)]="open"
        content="Opened by the button or the switch."
        [config]="{ close: { outside: false }, focus: { auto: false }, locale: 'en' }"
      />
      <har-switch [(checked)]="open" label="Open" />
    </har-flex>
  `,
})
export class ToggleTipControlled {
  readonly open = signal(false);
}
