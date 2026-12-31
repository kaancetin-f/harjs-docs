import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarInput, HarInputAddonAfter, HarInputIcon } from "@harjs/angular-ui";

const URL = "https://harjs.design";

@Component({
  imports: [HarButton, HarFlex, HarInput, HarInputAddonAfter, HarInputIcon],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-input placeholder="Search docs">
        <har-input-icon position="start">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="4.25" stroke="currentColor" stroke-width="1.5" />
            <path d="M10.5 10.5 13.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </har-input-icon>
        <har-input-addon-after><button harButton color="primary">Search</button></har-input-addon-after>
      </har-input>
      <har-input [value]="url" readOnly>
        <har-input-addon-after>
          <button harButton variant="outlined" color="gray" (click)="handleCopy()">
            {{ copied() ? "Copied" : "Copy" }}
          </button>
        </har-input-addon-after>
      </har-input>
      <har-input placeholder="you@company.com" type="email">
        <har-input-addon-after>
          <button harButton color="primary" variant="outlined">Subscribe</button>
        </har-input-addon-after>
      </har-input>
    </har-flex>
  `,
})
export class InputAddonButton {
  readonly url = URL;
  readonly copied = signal(false);

  handleCopy() {
    void navigator.clipboard.writeText(URL);
    this.copied.set(true);
  }
}
