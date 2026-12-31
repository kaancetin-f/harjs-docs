import { Component } from "@angular/core";
import { HarCard, HarFlex, HarParagraph } from "@harjs/angular-ui";

const variants = [
  {
    variant: "outlined",
    title: "Outlined",
    body: "Default surface. Canvas background and a subtle border, no shadow.",
  },
  {
    variant: "surface",
    title: "Surface",
    body: "Tinted fill with a matching border. Use for a quieter accent.",
  },
  {
    variant: "surface-borderless",
    title: "Surface borderless",
    body: "Same tint, no border. Sits flush on grouped layouts.",
  },
  {
    variant: "filled",
    title: "Filled",
    body: "Solid color for a primary highlight or hero tile.",
  },
] as const;

@Component({
  imports: [HarCard, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
      @for (item of variants; track item.variant) {
        <div style="flex: 1 1 16rem; min-width: 0">
          <har-card [title]="item.title" [variant]="item.variant" color="blue">
            <har-flex flexDirection="column" gap="var(--space-12)">
              <p harParagraph [color]="item.variant === 'filled' ? 'var(--color-text-on-dark)' : undefined">
                {{ item.body }}
              </p>
            </har-flex>
          </har-card>
        </div>
      }
    </har-flex>
  `,
})
export class CardVariants {
  readonly variants = variants;
}
