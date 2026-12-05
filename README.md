# KrishiDoctor AI

**Detect. Understand. Protect Your Crops.**

KrishiDoctor AI is a farmer-first crop health screening web app for Bihar, India. A farmer uploads a leaf photograph, selects a crop, and receives a clear demonstration assessment: possible disease, confidence, severity, observed symptoms, next steps and prevention tips — in plain language.

> **Important:** this is a frontend-only demonstration. All diagnosis results are simulated sample data. No machine-learning model runs, no backend exists and no photo leaves the device. The interface always labels results as simulated and directs farmers to an agricultural expert.

---

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 18 (JSX, no TypeScript) |
| Build | Vite 6 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Routing | React Router 6 |
| Icons | Lucide React |
| Data | Static mock dataset + `localStorage` |

No backend, no database, no API keys, no external services.

---

## Getting started

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

Other scripts:

```bash
npm run build      # production build into dist/
npm run preview    # preview the production build
```

### Note for Windows machines with Application Control

If a machine blocks Rollup's native `.node` binary (`ERR_DLOPEN_FAILED` / "An Application Control policy has blocked this file"), this project already installs `@rollup/wasm-node` and maps it over `rollup` via the `overrides` field in `package.json`. Builds then run on WebAssembly. On an unrestricted machine you may remove the `overrides` block and the `@rollup/wasm-node` dev dependency to use the faster native Rollup.

---

## Routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Home | Landing page: hero, problem/solution, workflow, crops, features, FAQ |
| `/detect-disease` | Detect | Drag-and-drop upload, crop selection, location, simulated analysis |
| `/diagnosis/:reportId` | Results | Report dashboard, uncertainty state, save and print |
| `/history` | History | Saved reports from `localStorage` |
| `/supported-crops` | Supported crops | Five crops and their demonstration disease library |
| `/how-it-works` | How it works | Four-step process, photo tips, reading confidence/severity |
| `/about` | About | Mission, Bihar context, benefits, contact placeholder |
| any other path | 404 | Custom not-found page with recovery links |

`/detect-disease?crop=rice` pre-selects a crop, which is how the crop cards link into the workflow.

---

## Project structure

```
public/
  images/                  Generated agricultural photography (hero, crops)
  favicon.svg  robots.txt  sitemap.xml  site.webmanifest
src/
  App.jsx                  Route table
  index.css                Design tokens, base styles, print styles
  components/
    Navbar.jsx  Footer.jsx  Layout.jsx  ScrollToTop.jsx  Toast.jsx
    LanguageSwitcher.jsx  English/Hindi toggle (icon toggle on phones)
    ImageUploader.jsx      Drag/drop, validation, preview, replace/remove
    AnalysisPanel.jsx      Animated multi-step loading state + skeletons
    CropCard.jsx  FaqAccordion.jsx  Disclaimer.jsx
    ui/                    Button, Container, SectionHeading, Badge,
                           PageHeader, Skeleton, EmptyState, DiagnosisMeter
  data/                    crops, diseases, faqs, steps (mock content)
  i18n/
    index.jsx              LanguageProvider + t() hook, persisted choice
    hi/                    Hindi dictionary keyed by English source text
  lib/
    diagnosis.js           Hash-based mock result selection, formatting
    image.js               File validation + in-browser canvas compression
    storage.js             localStorage history, session draft, quota fallback
    seo.js                 Per-page meta + JSON-LD helpers
    site.js                Brand constants and navigation
  pages/                   Home, Detect, Results, History, SupportedCrops,
                           HowItWorks, About, NotFound
```

---

## How the demo diagnosis works

1. The photo is validated (JPG/JPEG/PNG, ≤ 8 MB) and compressed in the browser to a 960 px JPEG so previews stay quick and saved reports fit in `localStorage`.
2. A deterministic hash of crop + file name + size picks one entry from that crop's demonstration disease library. The same photo always produces the same result, which makes the demo feel stable.
3. A "Simulate an unclear photo" checkbox under **Demo options** on the detect page produces the low-confidence / unable-to-classify state — useful for presentations.
4. The report is held in `sessionStorage` (so a refresh on the results page keeps it) until the farmer taps **Save Report**, which writes it to `localStorage` (latest 8 reports, with automatic trimming if the browser storage quota is reached).

To replace the mock engine with a real model later, only `createDiagnosis()` in `src/lib/diagnosis.js` and the shape of the report object need to change.

---

## Saved data and privacy

- Photos are processed locally with the Canvas API and never uploaded.
- Reports live in the browser's `localStorage` under `krishidoctor.history.v1`.
- Clearing browser data removes saved reports; the results page offers a print-friendly layout for keeping a paper copy.
- `/history` and `/diagnosis/*` are marked `noindex, nofollow`, and excluded in `robots.txt`, because their content is device-local.

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `forest` | `#14532D` | Primary brand, headings, dark sections |
| `leaf` | `#16A34A` | Actions, accents, icons |
| `mint` / `mint-soft` | `#DCFCE7` / `#F0FDF4` | Soft fills, highlights |
| `cream` | `#F8FAF5` | Page background |
| `ink` / `ink-soft` | `#172B20` / `#4B6154` | Body and secondary text |
| `harvest` | `#EAB308` | Warnings, severity, emphasis |

Tokens are declared with Tailwind 4's `@theme` in `src/index.css`, so `bg-forest`, `text-leaf` and friends are generated utilities. Typography pairs **Plus Jakarta Sans** (display) with **Inter** (body); Hindi switches to **Noto Sans Devanagari** with looser tracking.

---

## Language support (English / हिंदी)

The site is bilingual. The header (and the mobile header icon button) switches between English and Hindi instantly, without a reload, and remembers the choice in `localStorage` under `krishidoctor.lang.v1`. A first visit follows the browser language (`hi*` → Hindi, otherwise English).

- `LanguageProvider` in `src/i18n/index.jsx` exposes `{ lang, setLang, toggleLang, isHindi, t }`; it also keeps `<html lang>` in sync so screen readers and the Devanagari font rules follow the selection.
- `t('English source text', { placeholder: value })` returns the Hindi translation from `src/i18n/hi/` when the site is in Hindi, and the English source otherwise. A missing translation falls back to English rather than rendering an empty label.
- Crop and disease records stay in `src/data`; the interface picks `crop.hindi` / `disease.localName` for Hindi and the English name otherwise, so the two names are always shown in the right order.
- Report and history dates use `hi-IN` date formatting in Hindi.
- To revise wording, edit the Hindi strings in `src/i18n/hi/{common,home,pages,content,static}.js`. Keys must match the English string in the component exactly; interpolation uses `{name}` placeholders.

Accessibility and mobile-first choices: 44 px+ touch targets, visible focus rings, semantic landmarks, skip link, labelled form fields, inline + toast error messages, `aria-live` status for analysis and toasts, and `prefers-reduced-motion` support.

---

## SEO

- Unique title, description, keywords and canonical URL per route via `usePageMeta`.
- Open Graph and Twitter Card tags, updated per page.
- Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>` and a single H1 per page.
- JSON-LD: `Organization` + `WebSite` (index.html), `FAQPage` + `WebApplication` (home), `HowTo` + `BreadcrumbList` (how it works), `ItemList` + `BreadcrumbList` (supported crops).
- `public/robots.txt` and `public/sitemap.xml`.
- Lazy-loaded images below the fold with descriptive alt text; the hero image is preloaded.

**Before publishing:** replace the placeholder domain `https://krishidoctor.ai` in `index.html`, `src/lib/site.js`, `public/robots.txt` and `public/sitemap.xml`, and update the placeholder contact details on the About page. Update the sitemap `lastmod` values when content changes.

This is a client-rendered SPA. Crawlers that execute JavaScript will see the per-page metadata; for maximum static indexability, add SSR or prerendering (for example `vite-plugin-ssr`, a static-site generator, or Vite prerendering) before a production launch. No search ranking is guaranteed.

---

## Scripts and checks

- `npm run build` — production bundle, verified passing.
- Layout is mobile-first with fluid grids and `overflow-x: hidden`; the home page was checked at 320 px for horizontal overflow. Run a device-width pass (320 / 480 / 768 / 1024 / 1440 px) in your browser devtools before any public launch.

---

## Credits

Photography generated for this project and stored locally in `public/images`. Icons by [Lucide](https://lucide.dev). Content reviewed for agronomic safety: results avoid pesticide doses and always recommend expert confirmation.
