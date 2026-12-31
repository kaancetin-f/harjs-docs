import { Component, signal } from "@angular/core";
import { HarFlex, HarIcon, HarParagraph, HarSteps, HarTitle } from "@harjs/angular-ui";

const STEPS = [
  { key: "account", title: "Account", icon: "Folder" as const },
  { key: "details", title: "Details", icon: "Document" as const },
  { key: "payment", title: "Payment", icon: "CreditCard" as const },
];

const HEADINGS: Record<string, { title: string; description: string }> = {
  account: { title: "Workspace", description: "Name the workspace and choose a region." },
  details: { title: "Company", description: "Add billing profile and contact email." },
  payment: { title: "Payment Method", description: "Select the payment method you would like" },
};

@Component({
  imports: [HarFlex, HarIcon, HarParagraph, HarSteps, HarTitle],
  template: `
    <ng-template #content let-item>
      <har-flex flexWrap="wrap" alignItems="flex-start" gap="var(--space-24)" width="100%">
        <har-flex flexDirection="column" gap="var(--space-8)" flex="1 1 12rem">
          <h1 harTitle size="md">{{ headings[item.key].title }}</h1>
          <p harParagraph color="gray-500">{{ headings[item.key].description }}</p>
        </har-flex>
        <har-flex flexDirection="column" gap="var(--space-12)" flex="2 1 18rem">
          @if (item.key === "account") {
            <p harParagraph>Account details stay in this column on wide panes.</p>
          } @else if (item.key === "details") {
            <p harParagraph>The form sits in the wider column on the right.</p>
          } @else {
            <har-flex alignItems="center" gap="var(--space-8)">
              <svg harIcon="CreditCard" [size]="18" fill="light-dark(var(--blue-800), var(--blue-200))" />
              <p harParagraph>Card</p>
            </har-flex>
            <har-flex alignItems="center" gap="var(--space-8)">
              <svg harIcon="Inbox-Fill" [size]="18" fill="var(--gray-500)" />
              <p harParagraph color="gray-500">Bank transfer</p>
            </har-flex>
          }
        </har-flex>
      </har-flex>
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-responsive"
      [steps]="steps"
      [config]="{
        locale: 'en',
        header: true,
        theme: { current: 'light-dark(var(--blue-800), var(--blue-200))', completed: 'var(--green-500)' },
      }"
      [content]="content"
    />
  `,
})
export class StepsResponsive {
  readonly steps = STEPS;
  readonly headings = HEADINGS;
  readonly step = signal(2);
}
