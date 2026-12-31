import { Component } from "@angular/core";
import { HarAvatar, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAvatar, HarFlex],
  template: `
    <har-flex alignItems="center" gap="var(--space-12)">
      <har-avatar name="Caner Şanlı" />
      <har-avatar name="Kaan Çetin" color="primary" />
      <har-avatar />
      <har-avatar color="primary" />
    </har-flex>
  `,
})
export class AvatarBasic {}
