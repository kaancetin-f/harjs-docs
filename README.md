# HarJS docs

`@harjs/react-ui`, `@harjs/vue-ui` ve `@harjs/angular-ui` paketlerinin dokümantasyon sitesi: [harjs.design](https://harjs.design). Next.js + MDX ile yazılır, kütüphaneleri npm'den kullanır.

```bash
npm ci
npm run dev         # http://localhost:3001
npm run typecheck
npm test            # Vue ve Angular örneklerini derler ve render eder
npm run build
```

## Yapı

| Yol | İçerik |
| --- | --- |
| `content/react/`, `content/vue/`, `content/angular/` | Framework'e özel sayfalar (`/docs/react/...`, `/docs/vue/...`, `/docs/angular/...`) |
| `content/shared/` | İki framework'te aynı görünen sayfalar (Foundations) |
| `components/demos/react/`, `components/demos/vue/`, `components/demos/angular/` | Canlı örnekler; Code sekmesi bu dosyaları okur |
| `components/framework-switch.tsx` | Üst çubuktaki React \| Vue \| Angular seçici |
| `lib/navigation.ts` | Sol menü |
| `lib/vue/` | `.vue` örneklerini derleyen ve sayfaya bağlayan kod |
| `lib/angular/` | Angular örneklerini derleyen ve sayfaya bağlayan kod |

Yazım kuralları [CLAUDE.md](./CLAUDE.md) dosyasındadır.

## Yayınlanmamış bir sürümü denemek

```bash
(cd ../harjs-design-react-ui && npm run build && npm pack --pack-destination /tmp)
npm install --no-save /tmp/harjs-react-ui-*.tgz
```
