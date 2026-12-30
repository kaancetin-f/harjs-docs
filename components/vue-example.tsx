import fs from "node:fs";
import path from "node:path";
import { ExampleView } from "@/components/example-view";
import { VuePreview } from "@/components/vue-preview";
import { compileVue } from "@/lib/vue/compile";

const DEMOS_DIR = path.join(process.cwd(), "components/demos/vue");

export function VueExample({ file }: { file: string }) {
  // variables
  const source = fs.readFileSync(path.join(DEMOS_DIR, `${file}.vue`), "utf8").trim();

  return (
    <ExampleView code={source} lang="vue">
      <VuePreview code={compileVue(source, `${file}.vue`)} />
    </ExampleView>
  );
}

VueExample.displayName = "VueExample";
