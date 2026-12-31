import { Component, signal } from "@angular/core";
import { HarButton, HarLoading } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarLoading],
  template: `
    <button harButton variant="outlined" color="primary" (click)="show()">Show loading</button>
    @if (visible()) {
      <har-loading />
    }
  `,
})
export class LoadingBasic {
  readonly visible = signal(false);

  show() {
    this.visible.set(true);
    window.setTimeout(() => this.visible.set(false), 1600);
  }
}
