"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { DocsLogo } from "@/components/docs-logo";
import { FrameworkSwitch } from "@/components/framework-switch";
import { docHref, FRAMEWORK_INFO, type Framework } from "@/lib/framework";
import { getDocCategory, navigation, type NavItem } from "@/lib/navigation";
import { TableOfContents } from "@/components/table-of-contents";
import { ThemeToggle } from "@/components/theme-toggle";
import { CloseIcon } from "@/components/ds/icons";

const SIDEBAR_SCROLL_KEY = "harjs-docs-sidebar-scroll";
const OPTIONS_QUERY = "(min-width: 1280px)";

type DocsLayout = {
  optionsSlot: HTMLElement | null;
  optionsOpen: boolean;
  setOptionsOpen: (open: boolean) => void;
  figma?: string;
};

const DocsLayoutContext = createContext<DocsLayout>({
  optionsSlot: null,
  optionsOpen: false,
  setOptionsOpen: () => {},
});

export const useDocsLayout = () => useContext(DocsLayoutContext);

function NavIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      {open ? (
        <path
          d="M4 4l10 10M14 4 4 14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 5h12M3 9h12M3 13h12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

NavIcon.displayName = "NavIcon";

function HeaderLinks({ framework }: { framework: Framework }) {
  // variables
  const info = FRAMEWORK_INFO[framework];

  return (
    <>
      <Link href={docHref(framework)} data-active>
        Docs
      </Link>
      <a href={`https://www.npmjs.com/package/${info.package}`} target="_blank" rel="noreferrer">
        npm
      </a>
      <a href={info.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
    </>
  );
}

HeaderLinks.displayName = "HeaderLinks";

function scrollSidebarToActive(sidebar: HTMLElement): boolean {
  const active = sidebar.querySelector<HTMLElement>(
    ".nav-link[data-active='true']",
  );
  if (!active) {
    try {
      const saved = sessionStorage.getItem(SIDEBAR_SCROLL_KEY);
      if (saved) sidebar.scrollTop = Number(saved);
    } catch {
      /* private mode */
    }
    return true;
  }

  // Grid yüksekliği oturmadan scrollTop yazılmaz; caller tekrar dener.
  if (sidebar.scrollHeight <= sidebar.clientHeight + 1) return false;

  const sidebarRect = sidebar.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  sidebar.scrollTop +=
    activeRect.top -
    sidebarRect.top -
    sidebar.clientHeight / 2 +
    activeRect.height / 2;
  return true;
}

export function DocsShell({
  children,
  framework,
  slug,
  comingSoon,
  toc,
  figma,
}: {
  children: ReactNode;
  framework: Framework;
  /** `/docs/<framework>/` sonrasındaki yol */
  slug: string;
  /** Bu framework'te henüz olmayan sayfalar */
  comingSoon: string[];
  toc?: { id: string; text: string; level: number }[];
  figma?: string;
}) {
  // refs
  const _sidebar = useRef<HTMLElement>(null);
  const _search = useRef<HTMLInputElement>(null);
  const _rootClassName: string[] = ["docs-root"];

  // states
  const [navOpen, setNavOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [modifier, setModifier] = useState("Ctrl");
  const [optionsSlot, setOptionsSlot] = useState<HTMLElement | null>(null);
  const [optionsOpen, setOptionsOpen] = useState(false);

  // hooks
  const layout = useMemo(
    () => ({ optionsSlot, optionsOpen, setOptionsOpen, figma }),
    [optionsSlot, optionsOpen, figma],
  );

  // variables
  if (navOpen) _rootClassName.push("nav-open");
  const category = getDocCategory(slug);
  const needle = query.trim().toLocaleLowerCase("en");
  const visibleNavigation = needle
    ? navigation.flatMap((item): NavItem[] => {
        if (item.type === "link")
          return item.title.toLocaleLowerCase("en").includes(needle)
            ? [item]
            : [];
        const items = item.items.filter((child) =>
          child.title.toLocaleLowerCase("en").includes(needle),
        );
        return items.length > 0 ? [{ ...item, items }] : [];
      })
    : navigation;

  // methods
  const closeNav = useCallback(() => setNavOpen(false), []);
  const toggleNav = useCallback(() => setNavOpen((open) => !open), []);
  const closeOptions = useCallback(() => setOptionsOpen(false), []);

  // useEffects
  useEffect(() => {
    setModifier(/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl");
    // Geniş ekranda seçenek paneli açık başlar; dar ekranda üstte açıldığı için kapalı başlar.
    setOptionsOpen(window.matchMedia(OPTIONS_QUERY).matches);
  }, []);

  // ⌘K / Ctrl+K aramaya odaklanır; Escape, X-ray kendi Escape'ini işlemediyse seçenek panelini kapatır.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (window.matchMedia("(max-width: 860px)").matches) setNavOpen(true);
        window.requestAnimationFrame(() => _search.current?.focus());
      }
      if (event.key === "Escape" && optionsOpen && !event.defaultPrevented)
        closeOptions();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [optionsOpen, closeOptions]);

  useEffect(() => {
    closeNav();
  }, [framework, slug, closeNav]);

  useLayoutEffect(() => {
    const sidebar = _sidebar.current;
    if (!sidebar) return;

    let done = false;
    const tryFocus = () => {
      if (done) return;
      if (scrollSidebarToActive(sidebar)) done = true;
    };

    tryFocus();
    const frame = requestAnimationFrame(tryFocus);
    const retry = window.setTimeout(tryFocus, 50);
    const observer = new ResizeObserver(tryFocus);
    observer.observe(sidebar);

    const onScroll = () => {
      try {
        sessionStorage.setItem(SIDEBAR_SCROLL_KEY, String(sidebar.scrollTop));
      } catch {
        /* private mode */
      }
    };

    sidebar.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      done = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      observer.disconnect();
      sidebar.removeEventListener("scroll", onScroll);
    };
  }, [framework, slug, navOpen]);

  useEffect(() => {
    if (!navOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNav();
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [navOpen, closeNav]);

  return (
    <DocsLayoutContext.Provider value={layout}>
      <div className={_rootClassName.join(" ")}>
        <header className="docs-header">
          <div className="docs-header-inner">
            <button
              type="button"
              className="docs-nav-toggle"
              aria-expanded={navOpen}
              aria-controls="docs-sidebar"
              aria-label={navOpen ? "Close navigation" : "Open navigation"}
              onClick={toggleNav}
            >
              <NavIcon open={navOpen} />
            </button>
            <DocsLogo framework={framework} />
            <FrameworkSwitch framework={framework} slug={slug} />

            <div className="docs-header-actions">
              <label className="docs-search">
                <input
                  ref={_search}
                  type="search"
                  placeholder="Search docs…"
                  aria-label="Search docs"
                  aria-controls="docs-sidebar"
                  aria-keyshortcuts="Meta+K Control+K"
                  autoComplete="off"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setQuery("");
                    if (event.key === "Enter") {
                      const first =
                        _sidebar.current?.querySelector<HTMLAnchorElement>(
                          ".nav .nav-link",
                        );
                      if (needle && first) first.click();
                    }
                  }}
                />
                {query ? (
                  <button
                    type="button"
                    className="ds-search-clear"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery("");
                      _search.current?.focus();
                    }}
                  >
                    <CloseIcon />
                  </button>
                ) : (
                  <kbd>{modifier} K</kbd>
                )}
              </label>
              <ThemeToggle />
              <nav className="docs-header-nav" aria-label="Primary">
                <HeaderLinks framework={framework} />
              </nav>
            </div>
          </div>
        </header>

        <button
          type="button"
          className="docs-nav-backdrop"
          aria-label="Close navigation"
          tabIndex={navOpen ? 0 : -1}
          onClick={closeNav}
        />

        <div className="shell">
          <aside id="docs-sidebar" className="sidebar" ref={_sidebar}>
            <nav className="nav" aria-label="Documentation">
              <div className="sidebar-links">
                <HeaderLinks framework={framework} />
              </div>
              {visibleNavigation.map((item) => {
                if (item.type === "link") {
                  return (
                    <Link
                      key={item.slug}
                      href={docHref(framework, item.slug)}
                      className="nav-link"
                      data-active={slug === item.slug}
                      scroll={false}
                      onClick={closeNav}
                    >
                      {item.title}
                    </Link>
                  );
                }

                const groupActive =
                  !!needle ||
                  category === item.title ||
                  item.items.some((child) => slug === child.slug);

                return (
                  <div
                    key={item.title}
                    className="nav-group"
                    data-active={groupActive}
                  >
                    <p className="nav-group-title">{item.title}</p>
                    {item.items.map((child) => (
                      <Link
                        key={child.slug}
                        href={docHref(framework, child.slug)}
                        className="nav-link"
                        data-active={slug === child.slug}
                        scroll={false}
                        onClick={closeNav}
                      >
                        {child.title}
                        {comingSoon.includes(child.slug) ? <span className="nav-soon">Soon</span> : null}
                      </Link>
                    ))}
                  </div>
                );
              })}
              {visibleNavigation.length === 0 ? (
                <p className="nav-empty">No results</p>
              ) : null}
            </nav>
          </aside>

          <div className="main-wrap">
            <main className="main">{children}</main>
            {toc && toc.length > 0 ? <TableOfContents items={toc} /> : null}
            <div
              className="ds-options-slot"
              ref={setOptionsSlot}
              data-open={optionsOpen}
            />
          </div>
        </div>
      </div>
    </DocsLayoutContext.Provider>
  );
}

DocsShell.displayName = "DocsShell";
