import Link from 'next/link';
import { LogoMark } from '@/components/logo-mark';
import type { Framework } from '@/lib/framework';

export function DocsLogo({ framework = 'react' }: { framework?: Framework }) {
  return (
    <Link href="/" className="docs-logo">
      <LogoMark size={32} />
      <span className="docs-logo-text">
        <span className="docs-logo-full">
          @harjs/<em>{framework}-ui</em>
        </span>
        <span className="docs-logo-short">HarJS</span>
      </span>
    </Link>
  );
}

DocsLogo.displayName = "DocsLogo";
