import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Kendi sayfası kalmayan eski bileşen adresleri → bugünkü sayfa
const MOVED_COMPONENTS = {
  "form/button-action": "form/button",
  "form/button-group": "form/button",
  "form/checkbox-card": "form/checkbox",
  "form/checkbox-group": "form/checkbox",
  "form/radio-group": "form/radio",
};

// Tarayıcının hangi kaynaktan ne yükleyebileceği. Yeni bir dış kaynak eklenince buraya da yazılır.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // Sayfalar önceden üretildiği için Next'in satır içi betiklerine nonce verilemez.
  // Örnekler tarayıcıda derlenip new Function ile çalışır (lib/*/evaluate.ts); 'unsafe-eval' bu yüzden gerekli.
  // cloudflareinsights: Cloudflare'in sayfaya kendiliğinden eklediği ziyaret ölçümü
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  // Örneklerde dış adresten görsel kullanılır; Upload seçilen dosyayı blob olarak gösterir
  "img-src 'self' https: data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com",
  "frame-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  // frame-ancestors'ı tanımayan eski tarayıcılar için
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  output: "standalone",
  outputFileTracingRoot: __dirname,
  // Vue örnekleri sayfa üretilirken derlenir; derleyici sunucu paketine katılmaz.
  serverExternalPackages: ["@vue/compiler-sfc"],
  webpack: (config, { webpack, dev }) => {
    config.plugins.push(
      new webpack.DefinePlugin({
        __VUE_OPTIONS_API__: "true",
        __VUE_PROD_DEVTOOLS__: "false",
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
        // React Native paketleri bu iki değişkeni Metro'dan bekler
        __DEV__: JSON.stringify(dev),
        global: "globalThis",
      }),
    );
    // Paket ikonları üç boyutta verir; tarayıcı yalnız adı yazılanı alır, bu yüzden en keskin olanı seçilir
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^\.\/[\w/-]+\.png$/, (resource) => {
        if (/@harjs[\\/]react-native-ui[\\/]/.test(resource.context)) {
          resource.request = resource.request.replace(/\.png$/, "@3x.png");
        }
      }),
    );
    // React Native önizlemeleri tarayıcıda react-native-web ile çalışır
    config.resolve.alias = {
      ...config.resolve.alias,
      "react-native$": path.join(import.meta.dirname, "lib/native/react-native.tsx"),
    };
    // Tarayıcı derlemesi, yolu önceden bilinemeyen bir require içerir; örneklerde bu yola girilmez
    config.ignoreWarnings = [
      ...(config.ignoreWarnings ?? []),
      { module: /compiler-sfc\.esm-browser/ },
    ];
    return config;
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      // Google http adresini ayrı bir kopya sayıyordu. Ziyaretçinin protokolünü Cloudflare bu başlıkla bildirir;
      // sunucuya her istek http gelebildiği için x-forwarded-proto'ya bakmak sonsuz yönlendirme yaratabilir.
      {
        source: "/:path*",
        has: [{ type: "header", key: "cf-visitor", value: '.*"scheme":"http".*' }],
        destination: "https://harjs.design/:path*",
        permanent: true,
      },
      ...Object.entries(MOVED_COMPONENTS).map(([from, to]) => ({
        source: `/docs/components/${from}`,
        destination: `/docs/react/components/${to}`,
        permanent: true,
      })),
      { source: "/docs/installation", destination: "/docs/react", permanent: true },
      // Framework seçici gelmeden önceki adresler
      { source: "/docs/components/:path*", destination: "/docs/react/components/:path*", permanent: true },
      { source: "/docs/foundations/:path*", destination: "/docs/react/foundations/:path*", permanent: true },
      // Son seçilen framework çerezde durur (components/framework-switch.tsx)
      {
        source: "/docs",
        has: [{ type: "cookie", key: "harjs-framework", value: "vue" }],
        destination: "/docs/vue",
        permanent: false,
      },
      {
        source: "/docs",
        has: [{ type: "cookie", key: "harjs-framework", value: "angular" }],
        destination: "/docs/angular",
        permanent: false,
      },
      {
        source: "/docs",
        has: [{ type: "cookie", key: "harjs-framework", value: "react-native" }],
        destination: "/docs/react-native",
        permanent: false,
      },
      { source: "/docs", destination: "/docs/react", permanent: false },
    ];
  },
};

export default config;
