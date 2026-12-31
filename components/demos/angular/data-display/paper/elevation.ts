import { Component } from "@angular/core";
import { HarFlex, HarPaper, HarParagraph } from "@harjs/angular-ui";

const elevations = [0, 1, 2, 3, 4, 6, 8, 12, 16, 24] as const;

@Component({
  imports: [HarFlex, HarPaper, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
      @for (elevation of elevations; track elevation) {
        <div style="flex: 1 1 10.5rem; min-width: 0">
          <section harPaper [title]="'Elevation ' + elevation" [elevation]="elevation">
            <p harParagraph>Shadow level {{ elevation }}.</p>
          </section>
        </div>
      }
    </har-flex>
  `,
})
export class PaperElevation {
  readonly elevations = elevations;
}
