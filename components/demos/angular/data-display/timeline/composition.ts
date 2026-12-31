import { Component } from "@angular/core";
import {
  HarAvatar,
  HarButton,
  HarCard,
  HarChip,
  HarFlex,
  HarParagraph,
  HarTimeline,
  HarTimelineItem,
} from "@harjs/angular-ui";

@Component({
  imports: [HarAvatar, HarButton, HarCard, HarChip, HarFlex, HarParagraph, HarTimeline, HarTimelineItem],
  template: `
    <ol harTimeline size="lg" variant="surface" color="gray">
      <ng-template #title>
        <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
          Lucas Moras changed the labels
          <har-chip text="Design" color="purple" variant="surface" size="sm" />
          <har-chip text="API" color="blue" variant="surface" size="sm" />
        </har-flex>
      </ng-template>
      <li harTimelineItem description="1 January 2026" indicator="Columns" [title]="title"></li>
      <li
        harTimelineItem
        color="red"
        title="Jenna Smith removed Enas"
        description="12 January 2026"
        indicator="UserMinus"
      ></li>
      <ng-template #indicator><har-avatar name="Erica Stone" color="primary" aria-hidden="true" /></ng-template>
      <li harTimelineItem title="Erica Stone commented" description="12 January 2026" [indicator]="indicator">
        <har-card>
          <har-flex flexDirection="column" alignItems="flex-start" gap="var(--space-12)">
            <p harParagraph>The new flow is much easier to follow. Can we ship it with the next release?</p>
            <button harButton size="sm" variant="outlined" color="gray">Reply</button>
          </har-flex>
        </har-card>
      </li>
    </ol>
  `,
})
export class TimelineComposition {}
