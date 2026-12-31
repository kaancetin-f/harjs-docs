/** Angular örneklerini sayfaya bağlar. Yalnızca `import()` ile yüklenir; diğer sayfalar Angular indirmez. */
// Örnekler ve paketin kısmi derlenmiş bileşenleri çalışma anında derlenir; bu import hep en üstte kalır
import "@angular/compiler";
import * as Core from "@angular/core";
import { createApplication } from "@angular/platform-browser";
import * as AngularUI from "@harjs/angular-ui";
import { evaluateAngular } from "@/lib/angular/evaluate";

export async function mountAngular(target: HTMLElement, code: string, onError: (error: unknown) => void) {
  const Demo = evaluateAngular(code, { "@angular/core": Core, "@harjs/angular-ui": AngularUI });

  // Her örnek ayrı bir uygulamadır: bir örneğin hatası ya da bildirimi diğerini etkilemez
  const app = await createApplication({
    providers: [
      AngularUI.provideHarNotification({ locale: "en" }),
      { provide: Core.ErrorHandler, useValue: { handleError: onError } },
    ],
  });

  try {
    const demo = Core.createComponent(Demo, { environmentInjector: app.injector, hostElement: target });
    app.attachView(demo.hostView);
    app.tick();
  } catch (error) {
    app.destroy();
    throw error;
  }

  return () => app.destroy();
}
