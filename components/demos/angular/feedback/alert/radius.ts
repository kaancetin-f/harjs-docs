import { Component } from "@angular/core";
import { HarAlert, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarAlert, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      @for (radius of radii; track radius) {
        <har-alert status="information" [border]="{ radius }" message="border.radius = {{ radius }}" />
      }
    </har-flex>
  `,
})
export class AlertRadius {
  readonly radii = ["0", "4", "8", "16"] as const;
}
