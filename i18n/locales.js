// The site's locales, shared by nuxt.config.ts (i18n module and prerender
// list) and content.config.ts (the *_pages.json sources). The first one is the
// default locale. Pages read the codes at runtime with `useI18n().localeCodes`.
// `name` is the language's own name: the language switcher shows it next to
// the flag of the country in `language` (app/assets/images/flags/).
export const locales = [
  { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
  { code: 'fr', name: 'Français', language: 'fr-FR', file: 'fr.json' },
  { code: 'ja', name: '日本語', language: 'ja-JP', file: 'ja.json' },
  { code: 'es', name: 'Español', language: 'es-ES', file: 'es.json' },
  { code: 'de', name: 'Deutsch', language: 'de-DE', file: 'de.json' },
  { code: 'zh', name: '中文', language: 'zh-CN', file: 'zh.json' },
  { code: 'ko', name: '한국어', language: 'ko-KR', file: 'ko.json' },
  { code: 'pt', name: 'Português', language: 'pt-BR', file: 'pt.json' }
]

export const localeCodes = locales.map(l => l.code)

export const defaultLocale = localeCodes[0]
