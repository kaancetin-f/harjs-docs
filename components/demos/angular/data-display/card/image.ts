import { Component } from "@angular/core";
import { HarButton, HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

const images = {
  studio: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  terrace: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  city: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
  ada: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  alan: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
};

@Component({
  imports: [HarButton, HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
        <div style="flex: 1 1 16rem; min-width: 0">
          <ng-template #actions><har-chip text="Available" color="green" variant="surface" size="sm" /></ng-template>
          <har-card
            title="Studio North"
            [image]="{ src: images.studio, alt: 'Bright studio interior with oak furniture' }"
            [actions]="actions"
          >
            <har-flex flexDirection="column" gap="var(--space-12)">
              <p harParagraph>Open workspace in Şişli. 18 desks, north light, and a shared materials library.</p>
              <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-8)">
                <span style="font-weight: 700; color: light-dark(var(--gray-800), var(--gray-200))">$2,480 / mo</span>
                <button harButton variant="outlined" color="primary" size="sm">Tour</button>
              </har-flex>
            </har-flex>
          </har-card>
        </div>
        <div style="flex: 1 1 16rem; min-width: 0">
          <ng-template #actions2><har-chip text="New" color="blue" variant="surface" size="sm" /></ng-template>
          <har-card
            title="Terrace House"
            [image]="{ src: images.terrace, alt: 'Modern house with a planted terrace' }"
            [actions]="actions2"
          >
            <har-flex flexDirection="column" gap="var(--space-12)">
              <p harParagraph>Four-bed house with a planted roof and a ground-floor studio for the design team.</p>
              <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-8)">
                <span style="font-weight: 700; color: light-dark(var(--gray-800), var(--gray-200))">$6,900 / mo</span>
                <button harButton variant="outlined" color="primary" size="sm">Tour</button>
              </har-flex>
            </har-flex>
          </har-card>
        </div>
      </har-flex>
      <ng-template #actions3><button harButton variant="filled" color="white" size="sm">Visit</button></ng-template>
      <har-card
        title="Aurora Headquarters"
        [image]="{
          src: images.city,
          alt: 'Glass office towers at dusk',
          position: 'overlay',
          height: '18rem',
        }"
        [actions]="actions3"
      >
        <p harParagraph color="var(--color-text-on-dark)">
          Overlay puts the title and body on the photograph. A gradient keeps the type readable.
        </p>
      </har-card>
      <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
        <div style="flex: 1 1 20rem; min-width: 0">
          <har-card
            title="Ada Lovelace"
            [image]="{
              src: images.ada,
              alt: 'Portrait of Ada Lovelace',
              position: 'start',
              width: '7.5rem',
            }"
          >
            <har-flex flexDirection="column" gap="var(--space-12)">
              <p harParagraph size="sm" color="gray-500">Staff engineer</p>
              <har-flex flexWrap="wrap" gap="var(--space-8)">
                <har-chip text="Online" color="green" variant="surface" size="sm" />
                <button harButton variant="borderless" color="primary" size="sm">Message</button>
              </har-flex>
            </har-flex>
          </har-card>
        </div>
        <div style="flex: 1 1 20rem; min-width: 0">
          <har-card
            title="Alan Turing"
            [image]="{
              src: images.alan,
              alt: 'Portrait of Alan Turing',
              position: 'end',
              width: '7.5rem',
            }"
          >
            <har-flex flexDirection="column" gap="var(--space-12)">
              <p harParagraph size="sm" color="gray-500">Research</p>
              <har-flex flexWrap="wrap" gap="var(--space-8)">
                <har-chip text="Away" color="gray" variant="surface" size="sm" />
                <button harButton variant="borderless" color="primary" size="sm">Message</button>
              </har-flex>
            </har-flex>
          </har-card>
        </div>
      </har-flex>
    </har-flex>
  `,
})
export class CardImage {
  readonly images = images;
}
