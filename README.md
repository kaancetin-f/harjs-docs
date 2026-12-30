# HarJS docs

`@harjs/react-ui` ve `@harjs/vue-ui` paketlerinin dokümantasyon sitesi: [harjs.design](https://harjs.design). Next.js + MDX ile yazılır, kütüphaneleri npm'den kullanır.

```bash
npm ci
npm run dev         # http://localhost:3001
npm run typecheck
npm test            # Vue örneklerini derler ve render eder
npm run build
```

## Yapı

| Yol | İçerik |
| --- | --- |
| `content/react/`, `content/vue/` | Framework'e özel sayfalar (`/docs/react/...`, `/docs/vue/...`) |
| `content/shared/` | İki framework'te aynı görünen sayfalar (Foundations) |
| `components/demos/react/`, `components/demos/vue/` | Canlı örnekler; Code sekmesi bu dosyaları okur |
| `components/framework-switch.tsx` | Üst çubuktaki React \| Vue seçici |
| `lib/navigation.ts` | Sol menü |
| `lib/vue/` | `.vue` örneklerini derleyen ve sayfaya bağlayan kod |

Yazım kuralları [CLAUDE.md](./CLAUDE.md) dosyasındadır.

## Yayınlanmamış bir sürümü denemek

```bash
(cd ../harjs-design-react-ui && npm run build && npm pack --pack-destination /tmp)
npm install --no-save /tmp/harjs-react-ui-*.tgz
```
