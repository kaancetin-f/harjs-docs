import { Component } from "@angular/core";
import { HarCode } from "@harjs/angular-ui";

const SAMPLE = `import { Button } from "@harjs/react-ui";

export function App() {
  return <Button color="primary">Save</Button>;
}`;

@Component({
  imports: [HarCode],
  template: `<pre harCode lang="tsx" [code]="sample"></pre>`,
})
export class TypographyCode {
  readonly sample = SAMPLE;
}
