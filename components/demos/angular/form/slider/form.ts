import { Component, signal } from "@angular/core";
import { HarButton, HarSlider } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarSlider],
  template: `
    <form
      style="display: grid; gap: 24px; width: 100%; max-width: 400px"
      (submit)="$event.preventDefault(); handleSubmit($event)"
    >
      <har-slider name="volume" label="Volume" [value]="40" [config]="{ showValue: true, locale: 'en' }" />
      <har-slider multiple name="price" label="Price" [value]="[20, 80]" [config]="{ showValue: true, locale: 'en' }" />
      <div style="display: flex; align-items: center; gap: 16px">
        <button harButton type="submit" size="sm">Submit</button>
        <span>{{ result() }}</span>
      </div>
    </form>
  `,
})
export class SliderForm {
  readonly result = signal("");

  handleSubmit(event: Event) {
    const data = new FormData(event.currentTarget as HTMLFormElement);
    this.result.set(`volume: ${data.get("volume")}, price: ${data.getAll("price").join(" – ")}`);
  }
}
