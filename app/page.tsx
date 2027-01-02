import "@/styles/react.css";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { DocsLogo } from "@/components/docs-logo";
import { HeroShowcase } from "@/components/hero-showcase";
import {
  LandingCatalog,
  LandingCompatibility,
  LandingFrameworks,
  LandingInstall,
  LandingQuickStart,
  LandingWhy,
} from "@/components/landing-catalog";
import { ThemeToggle } from "@/components/theme-toggle";
import { docHref, FRAMEWORK_INFO, FRAMEWORKS } from "@/lib/framework";
import { socialMetadata, WEBSITE_JSON_LD } from "@/lib/seo";

const TITLE = "HarJS · UI components for React, Vue, Angular, React Native";
const DESCRIPTION =
  "Type-safe UI components for React, Vue, Angular, and React Native. One design, the same props, and CSS included.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  ...socialMetadata(TITLE, DESCRIPTION, "/"),
};

export default function HomePage() {
  return (
    <div className="landing">
      <JsonLd data={WEBSITE_JSON_LD} />
      <div className="landing-aurora" aria-hidden />
      <div className="landing-grain" aria-hidden />

      <header className="landing-nav">
        <DocsLogo />
        <div className="landing-links">
          <Link href="/docs/react">Docs</Link>
          <a href="https://www.npmjs.com/package/@harjs/react-ui" target="_blank" rel="noreferrer">
            npm
          </a>
          <a
            href="https://github.com/kaancetin-f/harjs-design-react-ui"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-kicker">React · Vue · Angular · React Native</div>
            <h1>
              Type-safe UI components,
              <em>CSS included.</em>
            </h1>
            <p>
              HarJS is an open source component library for forms, tables, data display, feedback,
              navigation, and layout. It has the same design and the same prop names in React, Vue,
              Angular, and React Native.
            </p>
            <div className="hero-actions">
              <Link href="/docs/react" className="btn btn-primary">
                Get started
              </Link>
              <Link href="/docs/react/components/form/button" className="btn btn-ghost">
                Browse components
              </Link>
            </div>
            <LandingInstall />
          </div>
          <HeroShowcase />
        </section>

        <LandingFrameworks />
        <LandingWhy />
        <LandingCatalog />
        <LandingCompatibility />
        <LandingQuickStart />

        <div className="landing-cta-wrap">
          <section className="landing-cta" aria-labelledby="landing-cta">
            <div>
              <h2 id="landing-cta">Next: install and render a Button</h2>
              <p>Requirements, framework notes, and troubleshooting live on Get Started.</p>
            </div>
            <Link href="/docs/react" className="btn btn-primary">
              Get started
            </Link>
          </section>
        </div>
      </main>

      <footer className="landing-foot">
        <span>MIT licensed</span>
        <nav className="framework-links" aria-label="Documentation by framework">
          {FRAMEWORKS.map((framework) => (
            <Link key={framework} href={docHref(framework)}>
              {FRAMEWORK_INFO[framework].label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}
