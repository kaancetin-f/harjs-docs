import { Component } from "@angular/core";
import { HarButton, HarFlex, HarToggleTip } from "@harjs/angular-ui";

const DIRECTIONS = [
  { value: "top", text: "Top" },
  { value: "right", text: "Right" },
  { value: "bottom", text: "Bottom" },
  { value: "left", text: "Left" },
] as const;

@Component({
  imports: [HarButton, HarFlex, HarToggleTip],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (item of directions; track item.value) {
        <har-toggle-tip
          [content]="'Preferred side: ' + item.value"
          [config]="{ direction: item.value, arrow: true, locale: 'en' }"
        >
          <button harButton variant="outlined" color="gray">{{ item.text }}</button>
        </har-toggle-tip>
      }
    </har-flex>
  `,
})
export class ToggleTipDirections {
  readonly directions = DIRECTIONS;
}
