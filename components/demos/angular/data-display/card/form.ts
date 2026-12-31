import { Component, signal } from "@angular/core";
import { HarButton, HarCard, HarCheckbox, HarFlex, HarInput, HarInputIcon, HarSelect } from "@harjs/angular-ui";
import type { Option } from "@harjs/angular-ui/types";

const roles: Option[] = [
  { value: "editor", text: "Editor" },
  { value: "viewer", text: "Viewer" },
  { value: "admin", text: "Admin" },
];

@Component({
  imports: [HarButton, HarCard, HarCheckbox, HarFlex, HarInput, HarInputIcon, HarSelect],
  template: `
    <ng-template #actions>
      <button harButton variant="borderless" color="gray" size="sm" type="button">Cancel</button>
    </ng-template>
    <har-card title="Invite teammate" [actions]="actions">
      <form (submit)="$event.preventDefault()">
        <har-flex flexDirection="column" gap="var(--space-16)">
          <har-input [(value)]="name" placeholder="Full name">
            <har-input-icon position="start">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="5.25" r="2.5" stroke="currentColor" stroke-width="1.5" />
                <path
                  d="M3.25 13.25c.7-2.15 2.4-3.25 4.75-3.25s4.05 1.1 4.75 3.25"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
            </har-input-icon>
          </har-input>
          <har-input [(value)]="email" placeholder="Email" type="email">
            <har-input-icon position="start">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2.25" y="3.75" width="11.5" height="8.5" rx="1.25" stroke="currentColor" stroke-width="1.5" />
                <path
                  d="M3 4.5 8 8.25 13 4.5"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </har-input-icon>
          </har-input>
          <har-select [(value)]="role" placeholder="Role" [options]="roles" />
          <har-checkbox [(checked)]="notify" label="Send an invite email" />
          <button harButton type="submit" color="primary" fullWidth>Send invite</button>
        </har-flex>
      </form>
    </har-card>
  `,
})
export class CardForm {
  readonly roles = roles;
  readonly name = signal("");
  readonly email = signal("");
  readonly role = signal<Option | undefined>(roles[0]);
  readonly notify = signal(true);
}
