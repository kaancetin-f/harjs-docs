import { Component } from "@angular/core";
import { HarButton, HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

const people = [
  {
    initials: "AL",
    name: "Ada Lovelace",
    role: "Staff engineer",
    tone: { bg: "light-dark(var(--blue-100), var(--blue-900))", fg: "light-dark(var(--blue-700), var(--blue-300))" },
    chip: { text: "Online", color: "green" as const },
  },
  {
    initials: "GH",
    name: "Grace Hopper",
    role: "Design lead",
    tone: {
      bg: "light-dark(var(--purple-100), var(--purple-900))",
      fg: "light-dark(var(--purple-700), var(--purple-300))",
    },
    chip: { text: "In a meeting", color: "orange" as const },
  },
  {
    initials: "AT",
    name: "Alan Turing",
    role: "Research",
    tone: { bg: "light-dark(var(--teal-100), var(--teal-900))", fg: "light-dark(var(--teal-700), var(--teal-300))" },
    chip: { text: "Away", color: "gray" as const },
  },
];

@Component({
  imports: [HarButton, HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
      @for (person of people; track person.name) {
        <div style="flex: 1 1 16rem; min-width: 0">
          <har-card>
            <har-flex flexDirection="column" gap="var(--space-16)">
              <har-flex alignItems="center" gap="var(--space-12)">
                <span
                  [style]="{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '2.5rem',
                    height: '2.5rem',
                    borderRadius: '999px',
                    background: person.tone.bg,
                    color: person.tone.fg,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    flexShrink: 0,
                  }"
                >
                  {{ person.initials }}
                </span>
                <har-flex flexDirection="column" gap="var(--space-2)" [flexGrow]="1">
                  <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200)); line-height: 1.3">
                    {{ person.name }}
                  </span>
                  <p harParagraph size="sm" color="gray-500">{{ person.role }}</p>
                </har-flex>
              </har-flex>
              <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-8)">
                <har-chip [text]="person.chip.text" [color]="person.chip.color" variant="surface" size="sm" />
                <button harButton variant="borderless" color="primary" size="sm">Message</button>
              </har-flex>
            </har-flex>
          </har-card>
        </div>
      }
    </har-flex>
  `,
})
export class CardTeam {
  readonly people = people;
}
