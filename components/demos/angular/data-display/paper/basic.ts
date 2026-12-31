import { Component } from "@angular/core";
import { HarChip, HarFlex, HarPaper, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarChip, HarFlex, HarPaper, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <section harPaper title="Overview">
        <har-flex flexDirection="column" gap="var(--space-12)">
          <p harParagraph>
            Paper is a content sheet with an optional header. Use it to group related copy without Card accents.
          </p>
          <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
            <har-chip text="Surface" color="gray" variant="surface" size="sm" />
            <har-chip text="Optional header" color="blue" variant="outlined" size="sm" />
          </har-flex>
        </har-flex>
      </section>
      <section harPaper>A sheet without a header. Keep supporting notes or a short summary here.</section>
    </har-flex>
  `,
})
export class PaperBasic {}
