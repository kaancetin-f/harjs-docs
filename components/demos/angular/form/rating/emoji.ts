import { Component } from "@angular/core";
import { HarRating } from "@harjs/angular-ui";

const MOODS = [
  { emoji: "😡", text: "Very bad" },
  { emoji: "😠", text: "Bad" },
  { emoji: "😐", text: "Okay" },
  { emoji: "😊", text: "Good" },
  { emoji: "😍", text: "Great" },
];

@Component({
  imports: [HarRating],
  template: `<har-rating size="lg" [value]="3" [config]="config" />`,
})
export class RatingEmoji {
  readonly config = {
    icon: (item: number) => MOODS[item - 1].emoji,
    highlight: "single" as const,
    texts: { value: (rating: number) => MOODS[rating - 1].text },
    locale: "en",
  };
}
