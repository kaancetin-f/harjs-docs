import { Component } from "@angular/core";
import { HarAvatar, HarAvatarGroup } from "@harjs/angular-ui";

@Component({
  imports: [HarAvatar, HarAvatarGroup],
  template: `
    <har-avatar-group [max]="3" size="md">
      <har-avatar name="Caner Şanlı" />
      <har-avatar name="Kaan Çetin" color="primary" />
      <har-avatar name="Deniz Kaya" />
      <har-avatar name="Elif Demir" />
      <har-avatar name="Mert Arslan" />
    </har-avatar-group>
  `,
})
export class AvatarGroup {}
