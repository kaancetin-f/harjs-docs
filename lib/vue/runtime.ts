/** Vue örneklerini sayfaya bağlar. Yalnızca `import()` ile yüklenir; React sayfaları Vue indirmez. */
import * as Vue from "vue";
import * as VueUI from "@harjs/vue-ui";
import { evaluateVue } from "@/lib/vue/evaluate";

export function mountVue(target: HTMLElement, code: string, onError: (error: unknown) => void) {
  const Demo = evaluateVue(code, { vue: Vue, "@harjs/vue-ui": VueUI });

  // Provider'lar uygulamada bir kez kökte durur; örneklerin kodunda tekrarlanmaz
  const app = Vue.createApp({
    render: () =>
      Vue.h(VueUI.LoadingProvider, null, () =>
        Vue.h(VueUI.NotificationProvider, { locale: "en" }, () => Vue.h(Demo)),
      ),
  });

  app.config.errorHandler = onError;
  app.mount(target);
  return () => app.unmount();
}
