export const FRAMEWORKS = ["react", "vue", "angular", "react-native"] as const;
export type Framework = (typeof FRAMEWORKS)[number];

export const FRAMEWORK_COOKIE = "harjs-framework";

export const FRAMEWORK_INFO: Record<
  Framework,
  { label: string; /** Dar ekranda seçicide görünen ad */ shortLabel?: string; package: string; github: string }
> = {
  react: {
    label: "React",
    package: "@harjs/react-ui",
    github: "https://github.com/kaancetin-f/harjs-design-react-ui",
  },
  vue: {
    label: "Vue",
    package: "@harjs/vue-ui",
    github: "https://github.com/kaancetin-f/harjs-design-vue-ui",
  },
  angular: {
    label: "Angular",
    package: "@harjs/angular-ui",
    github: "https://github.com/kaancetin-f/harjs-design-angular-ui",
  },
  "react-native": {
    label: "React Native",
    shortLabel: "Native",
    package: "@harjs/react-native-ui",
    github: "https://github.com/kaancetin-f/harjs-design-react-native-ui",
  },
};

/** Geniş ekran ve fare için tasarlanan, React Native paketinde desteklenmeyen bileşenler. Değer, yerine kullanılabilecek sayfadır. */
const NOT_ON_NATIVE: Record<string, string | null> = {
  "components/data-display/diagram": null,
  "components/data-display/dnd": null,
  "components/data-display/kanban-board": null,
  "components/data-display/tour": null,
  "components/data-display/transfer-list": "components/form/select",
  "components/feedback/tooltip": "components/feedback/toggle-tip",
  "components/form/text-editor": "components/form/input",
  "components/navigation/breadcrumb": null,
  "components/navigation/menu": null,
  "components/layout/layout": "components/layout/grid-system",
  "components/layout/splitter": null,
  "components/charts/gantt": null,
};

/** Bileşen bu framework'te destekleniyor mu? Desteklenmeyenler menüde "Not supported" etiketiyle görünür. */
export const isSupported = (framework: Framework, slug: string) =>
  framework !== "react-native" || !(slug in NOT_ON_NATIVE);

/** Desteklenmeyen bileşenin yerine kullanılabilecek sayfa. */
export const getAlternative = (slug: string) => NOT_ON_NATIVE[slug] ?? null;

/** `components/form/button` → `/docs/vue/components/form/button` */
export function docHref(framework: Framework, slug = "") {
  return slug ? `/docs/${framework}/${slug}` : `/docs/${framework}`;
}
