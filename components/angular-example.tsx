import fs from "node:fs";
import path from "node:path";
import { AngularPreview } from "@/components/angular-preview";
import { ExampleView } from "@/components/example-view";
import { compileAngular } from "@/lib/angular/compile";

const DEMOS_DIR = path.join(process.cwd(), "components/demos/angular");

export function AngularExample({ file }: { file: string }) {
  // variables
  const source = fs.readFileSync(path.join(DEMOS_DIR, `${file}.ts`), "utf8").trim();

  return (
    <ExampleView code={source} lang="ts" framework="angular">
      <AngularPreview code={compileAngular(source)} />
    </ExampleView>
  );
}

AngularExample.displayName = "AngularExample";
