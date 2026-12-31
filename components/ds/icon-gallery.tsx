"use client";

import { useMemo, useState } from "react";
import { Icon, SearchField } from "@/lib/ui";
import { ICON_PATHS } from "@react-ui/components/icons/paths";
import type { Icons } from "@harjs/react-ui/types";

const ICON_NAMES = Object.keys(ICON_PATHS).sort() as Icons[];

// Foundations → Icons: kütüphanedeki Phosphor (regular) ikonları, ada göre aranabilir. `names` verilmezse hepsi listelenir.
/** `code`, tıklanınca kopyalanacak metindir; `{name}` yerine ikon adı gelir. */
export function IconGallery({
  names = ICON_NAMES,
  code = '<Icon icon="{name}" />',
}: {
  names?: Icons[];
  code?: string;
}) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const visible = useMemo(() => {
    const text = query.trim().toLocaleLowerCase("en");
    return text ? names.filter((name) => name.toLocaleLowerCase("en").includes(text)) : names;
  }, [names, query]);

  const handleCopy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(code.replace("{name}", name));
      setCopied(name);
      window.setTimeout(() => setCopied((current) => (current === name ? null : current)), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="ds-icon-gallery not-prose">
      <SearchField
        size="sm"
        value={query}
        onChange={setQuery}
        placeholder={`Search ${names.length} icons`}
        aria-label="Search icons"
        config={{ locale: "en" }}
      />
      <ul className="ds-icon-grid">
        {visible.map((name) => (
          <li key={name}>
            <button type="button" onClick={() => handleCopy(name)} aria-label={`Copy ${name} icon code`}>
              <Icon icon={name} size={24} />
              <span>{copied === name ? "Copied" : name}</span>
            </button>
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="ds-icon-empty">No icons match “{query}”.</p>}
    </div>
  );
}
