# CGWire Website — Agent Guide

The CGWire marketing site. Nuxt 4, Vue 3, fully statically generated, deployed to Cloudflare Workers and Netlify.

For the broader workspace (Kitsu, Zou, gazu and how they relate to this site), see [`../CLAUDE.md`](../CLAUDE.md). The conventions below apply specifically to this repo.

## Stack

- **Nuxt 4** with `nuxt generate` — `preset: "static"`, no SSR at runtime.
- **Vue 3** with `<script setup>`.
- **Nuxt Content v3** for the content collections (markdown + JSON sources), backed by `better-sqlite3`.
- **Nuxt i18n v10** for EN / FR / JA with custom localized routes.
- **Bulma 0.9.4** plus **plain CSS** for styling (no preprocessor). Bulma is not an npm dependency: `app/assets/styles/bulma.css` is a copy trimmed to the rules that can match a class the site uses (about 260 of 2,360). A Bulma class that the site does not use yet has no rule there: copy its rules from the full 0.9.4 file first.

## Layout

```
app/
  components/        Reusable Vue components (Footer, ComparisonTable, Trial, UserLogos, ...)
  composables/       usePage (usePage, usePages, usePageSlugs, usePageTranslation), useSEO, ...
  data/              Static JS data (e.g. self-hosted-features.js)
  layouts/           Page layouts (tool-alternative, studio, ...)
  pages/             Top-level routes; dynamic ones via [slug].vue patterns
  assets/styles/     Global CSS: app.css imports the partials, variables.css
                     holds the palette, dark.css the dark theme
  assets/images/     One folder per usage: brand, icons, illustrations, backgrounds,
                     screenshots, customer-stories, spreadsheets, studios,
                     studios-inverted, productions, team, summit... No loose files
                     at the root; several components build paths dynamically from
                     a key (SubNavElement, TeamMember, KitsuFeatureBlock,
                     CustomerLogoBlock), so grep by folder before removing a file.

content/
  {en,fr,ja}_pages.json    Main per-locale collections: pages, alternatives, features,
                           audiences, studios, testimonials, customer_stories
  pages/{en,fr,ja}/*.md    Long-form markdown pages (privacy, terms, self-hosted, ...)
  faq/{en,fr,ja}/*.md      FAQ entries

i18n/
  routes.js                Localized URL templates per named route
  locales/{en,fr,ja}.json  UI strings

content.config.ts          Defines the jsonPages collection (custom source from *_pages.json)
nuxt.config.ts             Build config + the explicit prerender route generator

scripts/                   Tooling that is not part of the runtime
  deepl-translate.js       DeepL CLI wrapper used for first-pass translations
```

## Styles

- **Plain CSS with native nesting**, in the global sheets and in the `<style scoped>` blocks. Vite minifies the production CSS with lightningcss, which flattens the nesting for the browsers of its default target; in dev the nesting reaches the browser as written.
- **The palette** is in `app/assets/styles/variables.css` as custom properties on `:root`. A color derived from the palette (darker, lighter, transparent) is written as its value, with the source color in a comment.
- **The dark theme works by redefining variables**, in the `html.has-dark-mode.theme-dark` block of `dark.css`. A new block uses the theme colors (`--page-bg`, `--surface`, `--surface-blue`, `--surface-grey`, `--text-main`, `--text-slate`, `--text-muted`, `--green-text`...) and needs no dark rule. When the light value belongs to one page only, write `var(--pg-card-alt, #f7f9fb)`: the fallback is the light value, `dark.css` sets the dark one. A rule in `dark.css` is for what a variable cannot say (a filter, a shadow removed). Small green text uses `--green-text`, not `--cgwiregreen`: the brand green is too dark on the colored dark surfaces.
- **The global sheets** are imported by `app/assets/styles/app.css` in cascade order. Each one opens its own `html, body, div.body { ... }` block, the selector that lifts the site's rules above Bulma's. With native nesting every rule in that block weighs as much as `div.body`, also the ones that match through `html` or `body`: a default that components must override (the link color) stays outside the block.
- **Variables of one component** are custom properties declared on its root element (see `metrics.vue`, `CarbonReport.vue`).
- **Nesting in a `<style scoped>` block**: Vue adds the scope attribute to the innermost rules. Two cases go wrong. A rule with no rule directly inside it is scoped itself: `div.body { @media (...) { .a { } } }` becomes `div.body[data-v-…]`, which matches nothing since `div.body` is in `app.vue`, so put the `@media` outside (`@media (...) { div.body { .a { } } }`). A nested `:deep()` needs its `&`: `.a { & :deep(img) { } }`, not `.a { :deep(img) { } }`.

## Content system

Three content shapes coexist:

1. **`jsonPages`** — custom `defineCollectionSource` reading from `content/{lang}_pages.json`. Each top-level key (`pages`, `alternatives`, `audiences`, `features`, `studios`, `testimonials`, `customer_stories`) becomes a `pageType`. The object key is the filename, shared by every translation of a page; the `slug` field is the localized URL slug.
2. **`markdownPages`** — long-form markdown under `content/pages/{lang}/`.
3. **`faq`** — markdown under `content/faq/{lang}/`. The filename is the shared key, the `slug` frontmatter is the localized URL slug.

In `content.config.ts`, `pagesSource.getItem` returns a JSON-stringified payload, not a JS object. Nuxt Content uses the returned `content` string to compute a checksum for its dev cache; returning an object would coerce to `"[object Object]"` and the cache would never invalidate on edits. See `content.config.ts` for the rationale comment.

## i18n

- Default locale: `en` (no URL prefix). FR uses `/fr/...`, JA uses `/ja/...`.
- Per-route URL templates live in `i18n/routes.js` (e.g. `slug-alternative`, `features-slug`).
- Localized slugs live in the content itself: the `slug` field of each entry in `content/{lang}_pages.json` and the `slug` frontmatter of `content/faq/{lang}/*.md`. The locale files hold no slugs. For a page in `pages`, the slug is the last segment of its localized route in `routes.js`.
- A dynamic page queries by `route.params.slug` within the current locale (`usePage`), then finds its translations by filename (`usePageTranslation`, `getPageFilename`) to fill `useSetI18nParams` for the language switcher.
- A link to a dynamic page gets the localized slug from the collection: `usePages` with `select` for a list, `usePageSlugs(locale, [pageType])` for a filename to slug map. Components reference testimonials, stories, features and FAQ entries by filename, never by slug.

## Build and deploy

- `npm run build` runs `nuxt generate`. Output lives in `.output/public/` only — `preset: "static"`, no `server/` directory.
- `nuxt.config.ts` builds the full list of dynamic routes to prerender from each locale's `content/{lang}_pages.json` and the `slug` frontmatter of each locale's FAQ files. The native crawler misses many dynamic routes (notably the studios pages) when they are not linked from already-prerendered pages, so this list is the authoritative one.
- `failOnError: true` is set on the prerenderer: a render failure aborts the build instead of dropping the page silently from the output.
- Deploys: Cloudflare Workers via `wrangler deploy`, and Netlify (zero-config, picks up `nuxt generate` automatically).

## Dev workflow gotchas

- **Nuxt Content's dev cache lives outside `.nuxt`**. It is in `.data/content/contents.sqlite`. When editing files under `content/`, `rm -rf .nuxt .data && npm run dev` is the reliable reset. `rm -rf .nuxt` alone leaves the SQLite cache untouched and your edits invisible.
- **JSON content edits do not hot-reload** the collections in dev. Restart the dev server after editing `*_pages.json`.
- **A new translation needs its `slug`**: an entry without one in `{lang}_pages.json`, or a FAQ file without `slug` frontmatter, has no URL in that locale and is left out of the prerender list.

## Responsive layout

Rules that come from the phone, tablet and laptop passes of December 2026. The `responsive-pass` skill holds the method and the audit scripts.

- **A class of device is not a breakpoint.** The layout switches at 800px (phone layout), 960px (tablet block of `responsive.css`), 1024px (Bulma `.section` padding goes from 1.5rem to 3rem) and 1216px (the navbar collapses under it, a local change in `bulma.css`). An iPad at 768px gets the phone layout, one at 810 to 834px gets the desktop layout. Check a visual change at 390, 768, 820, 1024 and 1280px at least, and just above each switch point it touches.
- **One gutter per page.** The page `.section` gives the side padding (24px under 1024px, 48px above). A component or a nested `.section` inside it adds none. A block outside any `.section` needs its own gutter. The footer uses the padding Bulma gives to `.footer`.
- **Nothing has a width the screen cannot take.** No `min-width` or fixed `width` without an override for small screens; an `<img>` with a `width` attribute needs `max-width: 100%` where its box can shrink; a row of fixed-size cards must shrink or wrap; a markdown table scrolls in its own box (`ProseTable.vue`); a hero under `transform: scale()` needs `overflow-x: clip` on the page.
- **A grid spaces its items with `gap`.** The `margin-right` of `.flexrow-item`, or of the last card of a centered row, moves the content off the middle: reset it.
- **The desktop bar must fit its 1200px container in English, French and Japanese** from 1216px up. After a new menu entry or a longer label, measure the right edge of the sign up button against the navbar at 1216 and 1280px in the three languages. The tighter spacing for French and Japanese lives in `header.css` (`&:lang(fr)`, `&:lang(ja)`).
- **A responsive fix stays in its range.** A rule written for tablets with only `max-width` also applies to phones, and a rule on a shared component also applies to desktop. Bound it (`@media (min-width: 801px) and (max-width: N)`) or report the change it makes on the other screens. After a fix, measure the other classes of screens again.
- **Where the rule goes**: the component's scoped block for a component, the page for its layout, `responsive.css` for blocks shared by several pages. The global sheets are nested under `html, body, div.body`, so a scoped rule that must win starts with `div.body`. A scoped rule reaches the root element of a child component, not its inner elements (`:deep()`).
- **Gotchas**: a `<header>` element in a page takes the fixed navbar styles (use a `div`); Bulma navbar items are `display: block` when the menu is collapsed; `rem` is 16px and the body text 18px, so `1.5rem` is 24px and `1em` is 18px.
- **Proof**: no page may scroll sideways (`document.documentElement.scrollWidth` equals the viewport width). Measure it; do not judge from the diff.

## Editorial conventions

For user-facing copy on this site:

- No em dashes (`—`). Use commas, parentheses, colons, or short sentences.
- No marketing superlatives (`best`, `ultimate`, `leading`, `revolutionary`).
- Direct, factual, confident without being aggressive.
- Acknowledge competitors' strengths factually; do not attack.
- French and Japanese versions are kept in sync with the English source. The English version is rewritten first, reviewed, and only then translated.

## Commit conventions

Prefix every commit subject with a lowercase bracketed scope, then a description:

```
[scope] What changed in a few words
```

Scopes used in this repo include: `chore`, `i18n`, `content`, `qa`, `index`, `partners`, `self-hosted`, `shotgrid`, `ftrack`, `studios`, `pricing`, `footer`, `seo`, `build`. Add a new scope if needed; keep it lowercase and short.

Examples:

- `[i18n] Fix broken locale entries`
- `[shotgrid] Rewrite EN page with stronger angles`
- `[chore] Remove dead CSS`
- `[content] Tighten subtitle on alternatives pages`
- `[build] Prerender all dynamic routes explicitly`

Body (optional) explains the why, not the what. Co-author lines are welcome.

## Helper scripts

### `scripts/deepl-translate.js`

DeepL API wrapper for translation work. Requires `DEEPL_API_KEY` in the env (free-tier keys end in `:fx` and route to `api-free.deepl.com`; paid keys go to `api.deepl.com`).

```
DEEPL_API_KEY=... node scripts/deepl-translate.js --to JA "Hello, world"
echo "long text" | DEEPL_API_KEY=... node scripts/deepl-translate.js --to JA --formality prefer_more
DEEPL_API_KEY=... node scripts/deepl-translate.js --to FR --from EN --html "<p>text</p>"
```

Intended for first-pass Japanese translations of new copy. Always review the output against the editorial conventions above and the rest of the site before committing — DeepL is faithful to meaning but neutral on brand voice.
