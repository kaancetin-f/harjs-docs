import { Component, signal } from "@angular/core";
import { HarButton, HarIcon, HarNotification } from "@harjs/angular-ui";

const actions = [
  {
    id: "invite",
    label: "Invite teammate",
    icon: "UserPlus",
    status: "success",
    title: "Invitation sent",
    message: "Your teammate can now join the workspace.",
  },
  {
    id: "revoke",
    label: "Revoke access",
    icon: "UserMinus",
    status: "error",
    title: "Access removed",
    message: "The member can no longer open this workspace.",
  },
  {
    id: "link",
    label: "Create invite link",
    icon: "LinkSimple",
    status: "information",
    title: "Invite link created",
    message: "Share the secure link with your team.",
  },
  {
    id: "copy",
    label: "Copy workspace ID",
    icon: "Copy",
    status: "information",
    title: "Workspace ID copied",
    message: "You can paste it into a support request.",
  },
  {
    id: "access",
    label: "Check permissions",
    icon: "ShieldWarning",
    status: "warning",
    title: "Permissions need review",
    message: "Some members have access that may be outdated.",
  },
] as const;

type Action = (typeof actions)[number];

@Component({
  imports: [HarButton, HarIcon, HarNotification],
  template: `
    <div class="demo-notification-card">
      <div class="demo-notification-card-head">
        <span class="demo-notification-card-icon" aria-hidden="true">
          <svg harIcon="UsersThree" [size]="20" />
        </span>
        <div>
          <strong>Team workspace</strong>
          <p>Manage members and access</p>
        </div>
      </div>
      <div class="demo-notification-card-actions">
        @for (action of actions; track action.id) {
          <button
            harButton
            variant="surface-borderless"
            color="gray"
            size="sm"
            align="left"
            fullWidth
            [icon]="{ element: action.icon, position: 'start' }"
            (click)="show(action)"
          >
            {{ action.label }}
          </button>
        }
      </div>
      <har-notification
        [title]="active().title"
        [message]="active().message"
        [status]="active().status"
        direction="bottom-left"
        [trigger]="trigger()"
      />
    </div>
  `,
})
export class NotificationStatus {
  readonly actions = actions;
  readonly trigger = signal(false);
  readonly active = signal<Action>(actions[0]);

  show(action: Action) {
    this.active.set(action);
    this.trigger.update((value) => !value);
  }
}
