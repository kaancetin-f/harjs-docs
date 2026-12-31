import { Component } from "@angular/core";
import { HarIcon, HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarIcon, HarSlider],
  template: `
    <ng-template #gripVerticalIcon><svg harIcon="GripVertical" [size]="16" /></ng-template>
    <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
      <har-slider label="Speed" size="lg" [value]="40" [config]="{ thumb: { icon: gripVerticalIcon }, locale: 'en' }" />
      <har-slider
        multiple
        label="Working hours"
        size="lg"
        variant="filled"
        color="teal"
        [value]="[9, 18]"
        [config]="config"
      />
    </div>
  `,
})
export class SliderThumbIcon {
  readonly config = {
    max: 24,
    showValue: true,
    format: (hour: number) => `${hour}:00`,
    thumb: { icon: (index: number) => (index === 0 ? "Clock" : "Check") },
    locale: "en",
  };
}
