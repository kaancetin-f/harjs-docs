import { Component, inject } from "@angular/core";
import { HarButton, HarFlex, HarLoadingService } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex alignItems="center" gap="var(--space-12)">
      <button harButton variant="outlined" color="primary" [disabled]="loading.isLoading()" (click)="show()">
        Show loading
      </button>
    </har-flex>
  `,
})
export class LoadingHook {
  readonly loading = inject(HarLoadingService);

  show() {
    this.loading.setIsLoading(true);
    window.setTimeout(() => this.loading.setIsLoading(false), 1600);
  }
}
