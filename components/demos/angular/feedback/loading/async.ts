import { Component, inject } from "@angular/core";
import { HarButton, HarLoadingService } from "@harjs/angular-ui";

const saveAurora = () => new Promise<void>((resolve) => window.setTimeout(resolve, 2000));

@Component({
  imports: [HarButton],
  template: `<button harButton color="primary" [disabled]="loading.isLoading()" (click)="save()">Save</button>`,
})
export class LoadingAsync {
  readonly loading = inject(HarLoadingService);

  async save() {
    this.loading.setIsLoading(true);
    try {
      await saveAurora();
    } finally {
      this.loading.setIsLoading(false);
    }
  }
}
