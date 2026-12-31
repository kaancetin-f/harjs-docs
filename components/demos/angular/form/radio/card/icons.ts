import { Component, signal } from "@angular/core";
import { HarRadioCard, HarRadioGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarRadioCard, HarRadioGroup],
  template: `
    <har-radio-group [(value)]="role" orientation="horizontal" [columns]="3">
      <ng-template #icon>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linejoin="round"
          ></path>
          <path
            d="M9 12l2 2 4-4"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
        </svg>
      </ng-template>
      <har-radio-card value="admin" title="Admin" description="Give full access" [icon]="icon" />
      <ng-template #icon2>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8" r="3.25" stroke="currentColor" stroke-width="1.75"></circle>
          <path
            d="M5.5 19c1.2-3 3.5-4.5 6.5-4.5s5.3 1.5 6.5 4.5"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
          ></path>
        </svg>
      </ng-template>
      <har-radio-card value="user" title="User" description="Give limited access" [icon]="icon2" />
      <ng-template #icon3>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.75"></circle>
          <path
            d="M4 12h16M12 4c2.5 2.8 3.8 5.8 3.8 8S14.5 17.2 12 20c-2.5-2.8-3.8-5.8-3.8-8S9.5 6.8 12 4z"
            stroke="currentColor"
            stroke-width="1.75"
          ></path>
        </svg>
      </ng-template>
      <har-radio-card value="guest" title="Guest" description="Give read-only access" [icon]="icon3" />
      <ng-template #icon4>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.75"></rect>
          <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"></path>
        </svg>
      </ng-template>
      <har-radio-card value="blocked" title="Blocked" description="No access" [icon]="icon4" />
    </har-radio-group>
  `,
})
export class RadioCardIcons {
  readonly role = signal("admin");
}
