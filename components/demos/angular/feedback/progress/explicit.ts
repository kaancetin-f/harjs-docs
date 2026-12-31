import { Component } from "@angular/core";
import { HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const colors = ["gray", "white", "red", "orange", "yellow", "green", "teal", "blue", "cyan", "purple", "pink"] as const;

@Component({
  imports: [HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      @for (color of colors; track color) {
        <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
          <p harParagraph>{{ color }} · value 40</p>
          <har-progress [value]="40" [color]="color" />
        </har-flex>
      }
    </har-flex>
  `,
})
export class ProgressExplicit {
  readonly colors = colors;
}
