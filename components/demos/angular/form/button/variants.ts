import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      @for (item of colors; track item.color) {
        <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
          @for (style of styles; track style.variant) {
            <button harButton [variant]="style.variant" [color]="item.color">{{ item.label }} {{ style.label }}</button>
          }
        </har-flex>
      }
    </har-flex>
  `,
})
export class ButtonVariants {
  // ghost = borderless, subtle = surface-borderless
  readonly styles = [
    { variant: "filled", label: "Filled" },
    { variant: "outlined", label: "Outlined" },
    { variant: "borderless", label: "Ghost" },
    { variant: "surface-borderless", label: "Subtle" },
  ] as const;

  readonly colors = [
    { color: "primary", label: "Brand" },
    { color: "gray", label: "Neutral" },
    { color: "red", label: "Danger" },
  ] as const;
}
