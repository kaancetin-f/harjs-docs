import { Component } from "@angular/core";
import { HarAvatar, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAvatar, HarFlex],
  template: `
    <har-flex alignItems="center" gap="var(--space-12)">
      <har-avatar name="Deniz Kaya" status="online" size="lg" />
      <har-avatar name="Mert Arslan" status="away" size="lg" />
      <har-avatar name="Elif Demir" status="busy" size="lg" />
    </har-flex>
  `,
})
export class AvatarStatus {}
