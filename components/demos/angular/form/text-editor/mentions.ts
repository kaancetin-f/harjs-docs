import { Component, computed, signal } from "@angular/core";
import { HarTextEditor } from "@harjs/angular-ui";

type Person = { id: number; name: string };

const people: Person[] = [
  { id: 1, name: "Ahmet Çelik" },
  { id: 2, name: "Ali Koç" },
  { id: 3, name: "Ayşe Yılmaz" },
  { id: 4, name: "Caner Aksoy" },
  { id: 5, name: "Elif Kaya" },
  { id: 6, name: "Emre Yıldız" },
  { id: 7, name: "Fatma Öztürk" },
  { id: 8, name: "Hatice Aydın" },
  { id: 9, name: "Mehmet Demir" },
  { id: 10, name: "Merve Özdemir" },
  { id: 11, name: "Mustafa Arslan" },
  { id: 12, name: "Zeynep Şahin" },
];

@Component({
  imports: [HarTextEditor],
  template: `
    <har-text-editor
      [(value)]="value"
      placeholder="Write a note"
      [height]="200"
      [config]="{ locale: 'en' }"
      [dynamicList]="{ triggerKey: '@', color: 'purple', render: { display: 'name', items: people } }"
      (tagged)="tagged.set($event)"
    />
    @if (tagged().length > 0) {
      <p style="margin-top: 12px; color: var(--gray-600); font-size: 13px">Mentioned: {{ names() }}</p>
    }
  `,
})
export class TextEditorMentions {
  readonly people = people;
  readonly value = signal("<p>Type @ to mention someone</p>");
  readonly tagged = signal<Person[]>([]);
  readonly names = computed(() =>
    this.tagged()
      .map((person) => person.name)
      .join(", "),
  );
}
