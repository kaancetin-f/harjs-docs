"use client";

import { useEffect, useRef, useState } from "react";

/** Derlenmiş bir Angular örneğini React ağacının içinde gerçek bir Angular uygulaması olarak çalıştırır. */
export function AngularPreview({ code }: { code: string }) {
  // refs
  const _host = useRef<HTMLDivElement>(null);

  // states
  const [error, setError] = useState<Error | null>(null);

  // useEffects
  useEffect(() => {
    const host = _host.current;
    if (!host) return;

    let disposed = false;
    let unmount: (() => void) | undefined;
    // React'in yönettiği düğüme dokunmamak için Angular kendi kapsayıcısına bağlanır
    const target = document.createElement("div");
    target.className = "angular-preview-root";
    host.append(target);

    const fail = (caught: unknown) => {
      if (!disposed) setError(caught instanceof Error ? caught : new Error(String(caught)));
    };

    setError(null);
    import("@/lib/angular/runtime")
      .then(({ mountAngular }) => (disposed ? undefined : mountAngular(target, code, fail)))
      .then((next) => {
        // Uygulama kurulurken sayfadan çıkıldıysa hemen kapatılır
        if (disposed) next?.();
        else unmount = next;
      })
      .catch(fail);

    return () => {
      disposed = true;
      unmount?.();
      target.remove();
    };
  }, [code]);

  return (
    <>
      <div ref={_host} className="angular-preview" />
      {error ? <div className="example-live-error">{error.message}</div> : null}
    </>
  );
}

AngularPreview.displayName = "AngularPreview";
