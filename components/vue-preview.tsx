"use client";

import { useEffect, useRef, useState } from "react";

/** Derlenmiş bir Vue örneğini React ağacının içinde gerçek bir Vue uygulaması olarak çalıştırır. */
export function VuePreview({ code }: { code: string }) {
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
    // React'in yönettiği düğüme dokunmamak için Vue kendi kapsayıcısına bağlanır
    const target = document.createElement("div");
    target.className = "vue-preview-root";
    host.append(target);

    const fail = (caught: unknown) => {
      if (!disposed) setError(caught instanceof Error ? caught : new Error(String(caught)));
    };

    setError(null);
    import("@/lib/vue/runtime")
      .then(({ mountVue }) => {
        if (!disposed) unmount = mountVue(target, code, fail);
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
      <div ref={_host} className="vue-preview" />
      {error ? <div className="example-live-error">{error.message}</div> : null}
    </>
  );
}

VuePreview.displayName = "VuePreview";
