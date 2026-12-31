"use client";

import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SegmentedControl } from "@harjs/react-ui";
import { docHref, FRAMEWORK_COOKIE, FRAMEWORK_INFO, FRAMEWORKS, type Framework } from "@/lib/framework";

const ONE_YEAR = 60 * 60 * 24 * 365;

const MARKS: Record<Framework, () => React.JSX.Element> = {
  react: ReactMark,
  vue: VueMark,
  angular: AngularMark,
  "react-native": NativeMark,
};

/** Üst çubuktaki framework seçici: aynı sayfanın diğer framework'teki adresine. */
export function FrameworkSwitch({ framework, slug }: { framework: Framework; slug: string }) {
  // states
  const [, startTransition] = useTransition();
  // Seçim, yeni sayfa yüklenirken hemen kayar; geçiş bitince adresteki framework geçerli olur
  const [selected, setSelected] = useOptimistic(framework);

  // hooks
  const router = useRouter();

  // methods
  function select(value: string) {
    const next = value as Framework;
    // `/docs` adresi son seçime yönlenir (next.config.mjs → redirects)
    document.cookie = `${FRAMEWORK_COOKIE}=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    startTransition(() => {
      setSelected(next);
      router.push(docHref(next, slug));
    });
  }

  return (
    <SegmentedControl
      className="framework-switch"
      aria-label="Framework"
      size="sm"
      value={selected}
      onChange={select}
      options={FRAMEWORKS.map((item) => {
        const Mark = MARKS[item];
        const { label, shortLabel = label } = FRAMEWORK_INFO[item];
        return {
          value: item,
          "aria-label": label,
          label: (
            <>
              <span className="label-full">{label}</span>
              <span className="label-short">{shortLabel}</span>
            </>
          ),
          icon: <Mark />,
        };
      })}
    />
  );
}

FrameworkSwitch.displayName = "FrameworkSwitch";

function ReactMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  );
}

function VueMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M1 3h4.6L12 14.1 18.4 3H23L12 22 1 3Z" />
      <path d="M8 3h2.6L12 5.5 13.4 3H16l-4 7-4-7Z" opacity="0.55" />
    </svg>
  );
}

function AngularMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14.1 2H22l-.8 13.2L14.1 2ZM16.8 18.9 12 22l-4.8-3.1 1-2.4h7.6l1 2.4ZM9.4 14.1 12 7.8l2.6 6.3H9.4ZM9.9 2 2.8 15.2 2 2h7.9Z" />
    </svg>
  );
}

function NativeMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M10.5 18.5h3" strokeLinecap="round" />
    </svg>
  );
}
