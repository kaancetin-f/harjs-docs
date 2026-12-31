import { Component } from "@angular/core";
import { HarFlex, HarTitle } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarTitle],
  template: `
    <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
      <h6 harTitle>Heading xs</h6>
      <h5 harTitle>Heading sm</h5>
      <h4 harTitle>Heading md</h4>
      <h3 harTitle>Heading lg</h3>
      <h2 harTitle>Heading xl</h2>
      <h1 harTitle>Heading 2xl</h1>
    </har-flex>
  `,
})
export class TypographyTitle {}
