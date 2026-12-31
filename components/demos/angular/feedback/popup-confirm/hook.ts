import { Component, inject, signal } from "@angular/core";
import { HarButton, HarConfirmService, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)">
      <button harButton variant="outlined" color="red" (click)="remove()">Remove via service</button>
      <p harParagraph size="sm" color="gray-600">{{ result() }}</p>
    </har-flex>
  `,
})
export class PopupConfirmHook {
  private readonly confirm = inject(HarConfirmService);
  readonly result = signal("Waiting");

  async remove() {
    const confirmed = await this.confirm.ask({
      title: "Remove this item?",
      message: "The card leaves the board. Related comments stay in the archive.",
      status: "delete",
      confirmText: "Remove",
      cancelText: "Keep item",
    });
    this.result.set(confirmed ? "Removed" : "Kept");
  }
}
