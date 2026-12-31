import { Component } from "@angular/core";
import { HarAvatar, HarCard, HarFlex, HarParagraph, HarRating } from "@harjs/angular-ui";

@Component({
  imports: [HarAvatar, HarCard, HarFlex, HarParagraph, HarRating],
  template: `
    <div style="width: 100%; max-width: var(--size-360)">
      <har-card>
        <har-flex flexDirection="column" gap="var(--space-16)">
          <har-rating readOnly size="xs" color="orange" [value]="5" [config]="{ locale: 'en' }" />
          <p harParagraph>Setup took ten minutes and the whole team was using it by the afternoon.</p>
          <har-flex alignItems="center" gap="var(--space-12)">
            <har-avatar name="Elif Demir" />
            <p harParagraph>Elif Demir, Product Manager</p>
          </har-flex>
        </har-flex>
      </har-card>
    </div>
  `,
})
export class RatingTestimonial {}
