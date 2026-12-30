"use client";

import Link from "next/link";
import { docHref, FRAMEWORK_COOKIE, FRAMEWORK_INFO, FRAMEWORKS, type Framework } from "@/lib/framework";

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Üst çubuktaki React | Vue seçici: aynı sayfanın diğer framework'teki adresine gider. */
export function FrameworkSwitch({ framework, slug }: { framework: Framework; slug: string }) {
  // methods
  // `/docs` adresi son seçime yönlenir (next.config.mjs → redirects)
  function remember(next: Framework) {
    document.cookie = `${FRAMEWORK_COOKIE}=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  }

  return (
    <nav className="framework-switch" aria-label="Framework">
      {FRAMEWORKS.map((item) => (
        <Link
          key={item}
          href={docHref(item, slug)}
          aria-current={item === framework ? "true" : undefined}
          onClick={() => remember(item)}
        >
          {item === "react" ? <ReactMark /> : <VueMark />}
          <span>{FRAMEWORK_INFO[item].label}</span>
        </Link>
      ))}
    </nav>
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
