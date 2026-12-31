import { Component, signal } from "@angular/core";
import { HarFlex, HarSwitch } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSwitch],
  template: `
    <ng-template #moonIcon>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M13.25 9.15A5.25 5.25 0 0 1 6.85 2.75 5.5 5.5 0 1 0 13.25 9.15Z"></path>
      </svg>
    </ng-template>
    <ng-template #sunIcon>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      >
        <circle cx="8" cy="8" r="2.25"></circle>
        <path
          d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06"
        ></path>
      </svg>
    </ng-template>
    <ng-template #checkIcon>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M3.5 8.5 6.5 11.5 12.5 4.5"></path>
      </svg>
    </ng-template>
    <ng-template #closeIcon>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
      >
        <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5"></path>
      </svg>
    </ng-template>
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-16)">
      <har-switch [(checked)]="dark" label="Dark mode" [icon]="{ checked: moonIcon, unchecked: sunIcon }" />
      <har-switch
        [(checked)]="available"
        label="Available"
        color="green"
        [icon]="{ checked: checkIcon, unchecked: closeIcon }"
      />
    </har-flex>
  `,
})
export class SwitchIcons {
  readonly dark = signal(false);
  readonly available = signal(true);
}
