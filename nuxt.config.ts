import { readFileSync, readdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'url'
import i18nRoutes from './i18n/routes.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

const PRERENDER_LANGS = ['en', 'fr', 'ja', 'es', 'de', 'zh', 'ko']
const PRERENDER_DEFAULT_LANG = 'en'

function readJson(relPath) {
  return JSON.parse(readFileSync(resolve(__dirname, relPath), 'utf8'))
}

function readMdSlugs(relDir) {
  try {
    return readdirSync(resolve(__dirname, relDir))
      .filter(f => f.endsWith('.md'))
      .map(f => f.replace(/\.md$/, ''))
  } catch {
    return []
  }
}

// Build the explicit list of routes to prerender. The native crawler misses
// dynamic pages not linked from already-rendered pages (studios, partners…),
// so we enumerate them from the content JSON + i18n slug maps.
function buildPrerenderRoutes() {
  const enPages = readJson('content/en_pages.json')
  const locales = Object.fromEntries(
    PRERENDER_LANGS.map(lang => [lang, readJson(`i18n/locales/${lang}.json`)])
  )

  const localeSlug = (lang, slug) =>
    locales[lang]?.slugs?.[slug] || slug

  const withPrefix = (lang, path) =>
    lang === PRERENDER_DEFAULT_LANG ? path : `/${lang}${path}`

  const routes = new Set()

  // Studios: no i18n route entry, served at /studios/[slug] in all locales
  for (const slug of Object.keys(enPages.studios || {})) {
    for (const lang of PRERENDER_LANGS) {
      routes.add(withPrefix(lang, `/studios/${slug}`))
    }
  }

  // Collections with localized paths via i18n/routes.js + localized slugs
  const jsonCollections = [
    { collection: 'alternatives', routeKey: 'slug-alternative' },
    { collection: 'features', routeKey: 'features-slug' },
    { collection: 'audiences', routeKey: 'for-slug' }
  ]

  for (const { collection, routeKey } of jsonCollections) {
    const patterns = i18nRoutes[routeKey]
    if (!patterns) continue
    const slugs = Object.keys(enPages[collection] || {})
    for (const slug of slugs) {
      for (const lang of PRERENDER_LANGS) {
        const pattern = patterns[lang]
        if (!pattern) continue
        const path = pattern.replace('[slug]', localeSlug(lang, slug))
        routes.add(withPrefix(lang, path))
      }
    }
  }

  // Markdown-backed collections (faq, tools)
  const mdCollections = [
    { folder: 'faq', routeKey: 'faq-slug' },
    { folder: 'tools', routeKey: 'free-tools-slug' }
  ]

  for (const { folder, routeKey } of mdCollections) {
    const patterns = i18nRoutes[routeKey]
    if (!patterns) continue
    const slugs = readMdSlugs(`content/${folder}/en`)
    for (const slug of slugs) {
      for (const lang of PRERENDER_LANGS) {
        const pattern = patterns[lang]
        if (!pattern) continue
        const path = pattern.replace('[slug]', localeSlug(lang, slug))
        routes.add(withPrefix(lang, path))
      }
    }
  }

  // Standalone landing pages that aren't linked from anywhere (noindex), so the
  // crawler can't discover their localized variants. List them explicitly.
  const standalonePages = [{ path: '/partners', langs: ['en', 'fr'] }]
  for (const { path, langs } of standalonePages) {
    for (const lang of langs) {
      routes.add(withPrefix(lang, path))
    }
  }

  // Localized standalone pages declared in i18n/routes.js (linked from the nav).
  for (const key of ['productions', 'metrics', 'kitsu-summit-2027', 'tutorials']) {
    const patterns = i18nRoutes[key]
    if (!patterns) continue
    for (const lang of PRERENDER_LANGS) {
      const pattern = patterns[lang]
      if (pattern) routes.add(withPrefix(lang, pattern))
    }
  }

  // Yearly carbon reports, one page per published year.
  for (const year of ['2024', '2025']) {
    for (const lang of PRERENDER_LANGS) {
      const pattern = i18nRoutes['carbon-report-year'][lang]
      routes.add(withPrefix(lang, pattern.replace('[year]', year)))
    }
  }

  return Array.from(routes)
}

const prerenderRoutes = buildPrerenderRoutes()

export default defineNuxtConfig({
  compatibilityDate: '2026-02-19',
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // The site has its own dark mode: stop Dark Reader based night modes
        // (Firefox iOS and Android) from recoloring it, they turn the SVG waves
        // black. Nuxt drops a meta without content.
        { name: 'darkreader-lock', content: 'true' },
        // The theme class sets the color-scheme that applies (dark.styl).
        { name: 'color-scheme', content: 'light dark' },
        {
          name: 'keywords',
          content:
            'production management pipeline cg cg blender nuke 3dsmax maya animation movie vfx tracking shotgun alternative ftrack alternative 2D 3D'
        },
        {
          property: 'og:title',
          content:
            'CGWire - Collaboration Platform for Animation and VFX studios'
        },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:locale:alternate', content: 'fr_FR' },
        { property: 'og:locale:alternate', content: 'ja_JP' },
        { property: 'og:locale:alternate', content: 'es_ES' },
        { property: 'og:locale:alternate', content: 'de_DE' },
        { property: 'og:locale:alternate', content: 'zh_CN' },
        { property: 'og:locale:alternate', content: 'ko_KR' },
        {
          property: 'og:image',
          content: 'https://www.cg-wire.com/images/logo.svg'
        },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:url', content: 'http://twitter.com/cgwirekitsu/' },
        {
          name: 'twitter:title',
          content:
            'CGWire - Collaboration Platform for Animation and VFX studios'
        },
        {
          name: 'twitter:image',
          content: 'https://www.cg-wire.com/images/logo.svg'
        }
      ],
      script: [
        // Apply the theme before first paint to avoid a light flash: the
        // visitor's saved choice, else the browser's color scheme.
        // See app/components/ThemeToggle.vue.
        {
          innerHTML:
            "try{var t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('theme-dark')}catch(e){}"
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': 'https://www.cg-wire.com/#organization',
                name: 'CGWire',
                url: 'https://www.cg-wire.com',
                logo: 'https://www.cg-wire.com/images/logo.png',
                sameAs: [
                  'https://www.linkedin.com/company/cgwire/',
                  'https://instagram.com/cgwire',
                  'https://github.com/cgwire'
                ]
              },
              {
                '@type': 'WebSite',
                '@id': 'https://www.cg-wire.com/#website',
                name: 'CGWire',
                url: 'https://www.cg-wire.com',
                publisher: { '@id': 'https://www.cg-wire.com/#organization' }
              }
            ]
          })
        }
      ],
      link: [{ rel: 'icon', href: '/favicon.png' }],
      style: [],
      noscript: [{ children: 'Javascript is required' }]
    }
  },
  css: [
    '~/assets/styles/app.styl',
    '~/assets/styles/bulma.css',
    '~/assets/styles/dark.styl'
    // { src: "~/assets/styles/app.styl", lang: "stylus" },
    // '~/node_modules/lite-youtube-embed/src/lite-yt-embed.css'
  ],
  components: true,
  modules: [
    '@nuxtjs/i18n',
    // ["@funken-studio/sitemap-nuxt-3", { generateOnBuild: true }],
    'nuxt-aos',
    '@nuxt/content',
    '@nuxt/image',
    'nuxt-vitalizer',
    '@nuxtjs/sitemap'
  ],
  i18n: {
    baseUrl: 'https://www.cg-wire.com',
    defaultLocale: 'en',
    fallbackLocale: 'en',
    customRoutes: 'config',
    pages: i18nRoutes,
    locales: [
      {
        code: 'en',
        language: 'en-US',
        file: 'en.json'
      },
      {
        code: 'fr',
        language: 'fr-FR',
        file: 'fr.json'
      },
      {
        code: 'ja',
        language: 'ja-JP',
        file: 'ja.json'
      },
      { code: 'es', language: 'es-ES', file: 'es.json' },
      { code: 'de', language: 'de-DE', file: 'de.json' },
      { code: 'zh', language: 'zh-CN', file: 'zh.json' },
      { code: 'ko', language: 'ko-KR', file: 'ko.json' }
    ],
    lazy: true,
    langDir: 'locales/',
    detectBrowserLanguage: false
  },
  plugins: [
    { src: '~/plugins/crisp.js', mode: 'client' },
    { src: '~/plugins/matomo.js', mode: 'client', ssr: false }
  ],
  env: {
    baseUrl: process.env.BASE_URL || 'http://localhost:3000'
  },
  sitemap: {
    hostname: 'https://www.cg-wire.com',
    zeroRuntime: true
  },
  vitalizer: {
    // Vite lists every imported image and video as a prefetch link: several
    // MB per page that the visitor may never look at.
    disablePrefetchLinks: true
  },
  aos: {
    startEvent: 'DOMContentLoaded',
    useClassNames: false
  },
  image: {
    // Force ipx so the provider is not auto-switched to `netlify` on Netlify
    // builds. The Netlify provider emits /.netlify/images URLs that the static
    // prerender crawler cannot fetch (404 -> failOnError aborts the build), and
    // those runtime URLs would also 404 on the Cloudflare deploy. ipx keeps
    // fully static /_ipx/ output on every target.
    provider: 'ipx',
    dir: 'assets/',
    format: ['webp'],
    screens: {
      sm: 640,
      md: 768,
      lg: 1024
    },
    densities: [1],
    presets: {
      default: {
        modifiers: { quality: 80, format: 'webp' },
        sizes: 'sm:100vw md:800px'
      }
    }
  },
  vite: {
    css: {
      preprocessorOptions: {
        stylus: {
          additionalData: `@import "${resolve(__dirname, 'app/assets/styles/variables.styl')}"\n`
        }
      }
    }
  },
  nitro: {
    prerender: {
      failOnError: true,
      crawlLinks: true,
      routes: [
        ...prerenderRoutes,
        '/search-index.json',
        // Homepage feature tabs are v-if: only the default tab's screenshot is
        // in the prerendered HTML, so the crawler never emits the /_ipx/
        // variants of the other tabs and they 404 on the static deploy.
        ...[
          'kitsu-schedule-light',
          'kitsu-reports-light',
          'kitsu-compare-light',
          'kitsu-python-light'
        ].map(name => `/_ipx/f_webp/images/screenshots/${name}.png`)
      ],
      // Since Nuxt 4.4 the crawler discovers locale-prefixed sitemap aliases
      // (/fr/sitemap.xml, /ja/sitemap.xml, ...) that @nuxtjs/sitemap does not serve
      // (they 500). The real localized sitemaps are /__sitemap__/<locale>.xml,
      // referenced from /sitemap_index.xml, so these aliases are safe to skip.
      ignore: [/^\/(fr|ja|es|de|zh|ko)\/sitemap\.xml$/]
    }
  },
  experimental: {
    scanPageMeta: true
  }
  // vitalizer: {
  //   disableStylesheets: "entry",
  // },
})
