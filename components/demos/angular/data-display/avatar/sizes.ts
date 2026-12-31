import { Component } from "@angular/core";
import { HarAvatar, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAvatar, HarFlex],
  template: `
    <har-flex alignItems="center" gap="var(--space-12)">
      <har-avatar name="Ayşe Yılmaz" size="sm" />
      <har-avatar name="Ayşe Yılmaz" size="md" />
      <har-avatar name="Ayşe Yılmaz" size="lg" />
    </har-flex>
  `,
})
export class AvatarSizes {}
