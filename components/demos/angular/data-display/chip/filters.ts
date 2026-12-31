import { Component, signal } from "@angular/core";
import { HarChip, HarFlex } from "@harjs/angular-ui";

const options = ["Design", "API", "Docs", "QA", "Infra"];

@Component({
  imports: [HarChip, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      @for (option of options; track option) {
        <button
          type="button"
          [attr.aria-pressed]="active().includes(option)"
          style="background: none; border: 0; padding: 0; cursor: pointer"
          (click)="toggle(option)"
        >
          <har-chip
            [text]="option"
            color="blue"
            [variant]="active().includes(option) ? 'filled' : 'outlined'"
            [border]="{ radius: 'full' }"
          />
        </button>
      }
    </har-flex>
  `,
})
export class ChipFilters {
  readonly options = options;
  readonly active = signal(["Design", "API"]);

  toggle(option: string) {
    this.active.set(
      this.active().includes(option) ? this.active().filter((item) => item !== option) : [...this.active(), option],
    );
  }
}
