import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (radius of radii; track radius) {
        <button harButton color="primary" [border]="{ radius }">{{ radius }}</button>
      }
    </har-flex>
  `,
})
export class ButtonRadius {
  readonly radii = ["0", "2", "4", "6", "8", "12", "16", "20", "40", "full"] as const;
}
