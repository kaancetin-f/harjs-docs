import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@react-ui/assets/css/core/har-core.css";
// Üst çubuktaki framework seçici Vue ve Angular sayfalarında da React bileşenidir
import "@react-ui/assets/css/components/form/segmented-control/styles.css";
import { SITE_NAME } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./fonts.css";
import "./globals.css";
import "./ds.css";
import "./brand.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: SITE_NAME,
    template: "%s · HarJS",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeInitScript = `(function(){try{var k='harjs-docs-theme';var t=localStorage.getItem(k);if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="harjs-docs-theme" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
