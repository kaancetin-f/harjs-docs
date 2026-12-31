import { Component, DestroyRef, inject, signal } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarProgress } from "@harjs/angular-ui";

const TASKS = [
  { label: "Design tokens", value: 100 },
  { label: "Component API", value: 76 },
  { label: "Documentation", value: 42 },
];

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarProgress],
  template: `
    <har-flex flexDirection="column" gap="var(--space-20)" width="100%">
      <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
        <p harParagraph>Sprint 24</p>
        @for (task of tasks; track task.label) {
          <har-flex flexDirection="column" gap="var(--space-8)" width="100%">
            <p harParagraph>{{ task.label }} · {{ task.value }}%</p>
            <har-progress [value]="task.value" />
          </har-flex>
        }
      </har-flex>
      <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
        <p harParagraph>{{ percent() >= 100 ? "tokens.json uploaded" : "Upload tokens.json" }}</p>
        <har-progress [value]="percent()" isVisibleValue />
        <har-flex gap="var(--space-8)">
          <button harButton color="primary" [disabled]="running()" (click)="start()">
            {{ percent() >= 100 ? "Upload again" : "Start upload" }}
          </button>
        </har-flex>
      </har-flex>
    </har-flex>
  `,
})
export class ProgressUpload {
  readonly tasks = TASKS;
  readonly percent = signal(0);
  readonly running = signal(false);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  stop() {
    clearInterval(this.timer);
    this.running.set(false);
  }

  start() {
    this.percent.set(0);
    this.running.set(true);
    this.timer = setInterval(() => {
      this.percent.set(Math.min(100, this.percent() + 2));
      if (this.percent() === 100) this.stop();
    }, 40);
  }
}
