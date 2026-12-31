import { Component } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

const COLLISIONS = ["none", "push", "swap"] as const;

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      @for (collision of collisions; track collision) {
        <har-slider
          multiple
          [label]="collision"
          [value]="[30, 60]"
          [config]="{ showValue: true, thumb: { collision }, locale: 'en' }"
        />
      }
    </div>
  `,
})
export class SliderCollision {
  readonly collisions = COLLISIONS;
}
