import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const colors = ["gray", "white", "red", "orange", "yellow", "green", "teal", "blue", "cyan", "purple", "pink"] as const;

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-16)">
      @for (color of colors; track color) {
        <har-flex flexDirection="column" alignItems="center" gap="var(--space-8)">
          <p harParagraph>{{ color }}</p>
          <har-progress type="circle" [value]="64" [color]="color" isVisibleValue />
        </har-flex>
      }
    </har-flex>
  `,
})
export class ProgressCircleColors {
  readonly colors = colors;
}
