import { Component, signal } from "@angular/core";
import { HarButton, HarButtonGroup, HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarButtonGroup, HarSlider],
  template: `
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider [(value)]="volume" label="Volume" [config]="{ showValue: true, locale: 'en' }" />
      <har-button-group size="sm">
        <button harButton (click)="volume.set(0)">Mute</button>
        <button harButton (click)="volume.set(100)">Max</button>
      </har-button-group>
    </div>
  `,
})
export class SliderControlled {
  readonly volume = signal(40);
}
