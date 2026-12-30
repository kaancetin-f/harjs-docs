export const FRAMEWORKS = ["react", "vue"] as const;
export type Framework = (typeof FRAMEWORKS)[number];

export const FRAMEWORK_COOKIE = "harjs-framework";

export const FRAMEWORK_INFO: Record<Framework, { label: string; package: string; github: string }> = {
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
};

/** `components/form/button` → `/docs/vue/components/form/button` */
export function docHref(framework: Framework, slug = "") {
  return slug ? `/docs/${framework}/${slug}` : `/docs/${framework}`;
}
