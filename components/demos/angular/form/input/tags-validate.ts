import { Component, computed, signal } from "@angular/core";
import { HarInputTags } from "@harjs/angular-ui";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  imports: [HarInputTags],
  template: `
    <har-input-tags
      [(value)]="emails"
      label="Recipients"
      placeholder="Add an email"
      [validate]="validate"
      [validation]="validation()"
      (valueChange)="rejected.set(undefined)"
      (reject)="rejected.set($event.value)"
    />
  `,
})
export class InputTagsValidate {
  readonly emails = signal<string[]>(["ayse@example.com"]);
  readonly rejected = signal<string | undefined>(undefined);
  readonly validation = computed(() =>
    this.rejected() ? { text: `"${this.rejected()}" is not a valid email.` } : undefined,
  );
  readonly validate = (value: string) => EMAIL.test(value);
}
