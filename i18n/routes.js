export const routes = {
  about: {
    en: '/about',
    fr: '/a-propos',
    ja: '/企業情報'
  },
  metrics: {
    en: '/metrics',
    fr: '/metrics',
    ja: '/metrics'
  },
  'customer-stories': {
    en: '/customer-stories',
    fr: '/temoignages-clients',
    ja: '/導入事例'
  },
  pricing: {
    en: '/pricing',
    fr: '/tarifs',
    ja: '/料金体系'
  },
  productions: {
    en: '/productions',
    fr: '/productions',
    ja: '/制作作品'
  },
  privacy: {
    en: '/privacy',
    fr: '/confidentialite',
    ja: '/個人情報保護方針'
  },
  spreadsheets: {
    en: '/spreadsheets',
    fr: '/tableurs',
    ja: '/表計算機能'
  },
  terms: {
    en: '/terms',
    fr: '/conditions-generales',
    ja: '/利用規約'
  },
  'kitsu-summit-2027': {
    en: '/kitsu-summit-2027',
    fr: '/kitsu-summit-2027',
    ja: '/kitsu-summit-2027'
  },
  'carbon-report': {
    en: '/carbon-report',
    fr: '/rapport-carbone',
    ja: '/炭素排出報告'
  },
  'carbon-report-year': {
    en: '/carbon-report/[year]',
    fr: '/rapport-carbone/[year]',
    ja: '/炭素排出報告/[year]'
  },
  community: {
    en: '/community',
    fr: '/communaute',
    ja: '/利用者コミュニティ'
  },
  tutorials: {
    en: '/tutorials',
    fr: '/tutoriels',
    ja: '/動画チュートリアル'
  },
  'self-hosted': {
    en: '/self-hosted',
    fr: '/auto-heberge',
    ja: '/機能/自社運用型'
  },
  'software-integrations': {
    en: '/software-integrations',
    fr: '/integrations-logicielles',
    ja: '/外部システム連携'
  },
  studios: {
    en: '/studios',
    fr: '/studios',
    ja: '/制作会社'
  },
  'slug-alternative': {
    en: '/[slug]-alternative',
    fr: '/[slug]-alternative',
    ja: '/[slug]の代替ツール'
  },
  'features-slug': {
    en: '/features/[slug]',
    fr: '/fonctionnalités/[slug]',
    ja: '/機能/[slug]'
  },
  'for-slug': {
    en: '/for-[slug]',
    fr: '/pour-[slug]',
    ja: '/業界別-[slug]'
  },
  'faq-slug': {
    en: '/faq/[slug]',
    fr: '/questions-frequentes/[slug]',
    ja: '/よくある質問/[slug]'
  },
  'free-tools': {
    en: '/free-tools',
    fr: '/outils-gratuits',
    ja: '/無料ツール'
  },
  'free-tools-slug': {
    en: '/free-tools/[slug]',
    fr: '/outils-gratuits/[slug]',
    ja: '/無料ツール/[slug]'
  }
}

// These locales keep the English URLs, under their /<code> prefix.
for (const patterns of Object.values(routes)) {
  for (const lang of ['es', 'de', 'zh', 'ko']) patterns[lang] = patterns.en
}

export default routes
