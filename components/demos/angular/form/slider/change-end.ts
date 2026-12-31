import { Component, signal } from "@angular/core";
import { HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider
        [(value)]="value"
        label="Brightness"
        [config]="{ locale: 'en' }"
        (changeEnd)="saved.set($event)"
      />
      <span>value: {{ value() }} · changeEnd: {{ saved() }}</span>
    </div>
  `,
})
export class SliderChangeEnd {
  readonly value = signal(50);
  readonly saved = signal(50);
}
