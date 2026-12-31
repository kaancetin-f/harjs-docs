import { Component, inject } from "@angular/core";
import { HarButton, HarFlex, HarNotificationService } from "@harjs/angular-ui";

const saveAurora = () =>
  new Promise<{ name: string }>((resolve) => {
    setTimeout(() => resolve({ name: "Aurora" }), 2000);
  });

const failPipeline = () =>
  new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Pipeline failed")), 2000);
  });

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      <button harButton variant="outlined" color="primary" (click)="publish()">Publish</button>
      <button harButton variant="outlined" color="red" (click)="failPublish()">Fail Publish</button>
    </har-flex>
  `,
})
export class NotificationPromise {
  private readonly notification = inject(HarNotificationService);

  publish() {
    void this.notification.promise(saveAurora(), {
      loading: { title: "Publishing…", message: "Deploying Sprint 24." },
      success: (data) => ({ title: "Published", message: data.name + " is live." }),
      error: { title: "Publish failed", message: "Check the pipeline." },
    });
  }

  failPublish() {
    void this.notification
      .promise(failPipeline(), {
        loading: { title: "Publishing…", message: "Deploying Sprint 24." },
        success: { title: "Published", message: "Sprint 24 is live." },
        error: { title: "Publish failed", message: "Check the pipeline." },
      })
      .catch(() => undefined);
  }
}
