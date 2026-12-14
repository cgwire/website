<template>
  <footer class="footer">
    <div class="footer-main">
      <div class="footer-brand">
        <nuxt-link :to="$localePath('index')" class="footer-logo-link">
          <img
            class="footer-logo"
            src="~/assets/images/brand/logo.png"
            alt="CGWire logo"
            width="100"
          />
        </nuxt-link>
        <p class="footer-mission">
          {{ subtitle }}
        </p>
        <div class="footer-social">
          <a
            href="https://www.linkedin.com/company/cgwire/"
            aria-label="LinkedIn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
              />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href="https://instagram.com/cgwire" aria-label="Instagram">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="https://github.com/cgwire" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
        </div>
      </div>

      <div class="footer-col">
        <p class="footer-title">{{ $t('header.title.product') }}</p>
        <ul class="footer-links">
          <li>
            <nuxt-link :to="$localePath('kitsu')"> Kitsu </nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('studios')">{{
              $t('header.title.studios')
            }}</nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('customer-stories')">{{
              $t('header.title.customer-stories')
            }}</nuxt-link>
          </li>
          <li v-for="feature in featurePages" :key="feature.stem">
            <nuxt-link
              :to="
                $localePath({
                  name: 'features-slug',
                  params: { slug: feature.slug }
                })
              "
            >
              {{ feature.name }}
            </nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('software-integrations')">{{
              $t('header.title.software-integrations')
            }}</nuxt-link>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <p class="footer-title">{{ $t('header.title.resources') }}</p>
        <ul class="footer-links">
          <li>
            <nuxt-link :to="$localePath('tutorials')">
              {{ $t('header.title.tutorials') }}
            </nuxt-link>
          </li>
          <li>
            <a href="https://blog.cg-wire.com">{{ $t('header.title.blog') }}</a>
          </li>
          <li>
            <a href="https://kitsu.cg-wire.com">{{
              $t('header.title.documentation')
            }}</a>
          </li>
          <li>
            <a href="https://dev.kitsu.cloud">{{ $t('header.title.dev') }}</a>
          </li>
          <li>
            <a href="https://cgwire.canny.io/changelog">{{
              $t('header.title.changelog')
            }}</a>
          </li>
          <li>
            <a href="https://github.com/cgwire/kitsu">{{
              $t('header.title.translations')
            }}</a>
          </li>
          <li>
            <a href="https://hub.docker.com/r/cgwire/cgwire">{{
              $t('header.title.docker')
            }}</a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <p class="footer-title">{{ $t('footers.title.company') }}</p>
        <ul class="footer-links">
          <li>
            <nuxt-link :to="$localePath('about')">{{
              $t('footers.link.about')
            }}</nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('contact')">{{
              $t('footers.link.contact')
            }}</nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('sustainable-ai-manifesto')">{{
              $t('footers.link.manifesto')
            }}</nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('carbon-report')">{{
              $t('footers.link.carbon')
            }}</nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('metrics')">{{
              $t('footers.link.metrics')
            }}</nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('terms')">{{
              $t('footers.link.terms')
            }}</nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('privacy')">{{
              $t('footers.link.privacy')
            }}</nuxt-link>
          </li>
        </ul>
      </div>
      <!-- FAQ column: second row, full width -->
      <div class="footer-col footer-col--faq">
        <p class="footer-title">{{ $t('pricing.faq.title') }}</p>
        <ul class="footer-links">
          <li v-for="alternative in alternativePages" :key="alternative.stem">
            <nuxt-link
              :to="
                $localePath({
                  name: 'slug-alternative',
                  params: { slug: alternative.slug }
                })
              "
            >
              Kitsu vs {{ alternative.tool }}
            </nuxt-link>
          </li>
          <li>
            <nuxt-link :to="$localePath('self-hosted')">
              {{ $t('footers.link.hosting') }}
            </nuxt-link>
          </li>

          <li v-for="faq in faqPages" :key="faq.stem">
            <nuxt-link
              :to="
                $localePath({
                  name: 'faq-slug',
                  params: { slug: faq.slug }
                })
              "
            >
              {{ faq.title }}
            </nuxt-link>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copyright">
        © {{ new Date().getFullYear() }} CGWire. {{ $t('footers.rights') }}
      </p>
    </div>
  </footer>
</template>

<script setup>
const { locale } = useI18n()

// Only the tagline of the home page, not the whole page.
const { data: subtitle } = await usePageByFilename(locale, 'index', {
  pageType: 'pages',
  select: ['meta'],
  key: 'subtitle',
  transform: page => page?.meta?.main?.subtitle ?? ''
})

// The `slug` of a jsonPages entry is already the localized one, so it can be
// passed to the route as is. Only the fields needed for the links are
// selected, since the footer is rendered on every page.
const { data: featurePages } = await usePages(locale, {
  pageType: 'features',
  select: ['stem', 'slug', 'name']
})

const { data: alternativePages } = await usePages(locale, {
  pageType: 'alternatives',
  select: ['stem', 'slug', 'tool']
})

const { data: faqPages } = await useFaqLinks(locale)
</script>

<style scoped>
/* ── Footer shell ────────────────────────────────────────────────────────────── */
.footer {
  border-top: 3px solid var(--cgwiregreen);
  background: #fff;
  font-size: 0.875rem;
  color: var(--text-main);

  /* Bulma already pads the footer by 1.5rem on each side: on a phone it is
     the only gutter, the same one as the page sections. */
  @media (max-width: 560px) {
    padding-bottom: 2rem;
  }
}

/* ── Main grid ─────────────────────────────────────────────────────────────────
   Row 1: brand (220px) | company | resources
   Row 2: FAQ spanning all 3 columns */
.footer-main {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  grid-template-rows: auto auto;
  column-gap: 2rem;
  row-gap: 2rem;
  max-width: 1100px;
  margin: 0 auto;
  padding: 3rem 1.5rem 2rem;

  /* Under 1024px the page sections have a 1.5rem gutter, the one Bulma
     already gives to the footer. */
  @media (max-width: 1023px) {
    padding-left: 0;
    padding-right: 0;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    column-gap: 1.5rem;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    padding: 0 0 1.5rem;
  }
}

/* ── Brand column ────────────────────────────────────────────────────────────── */
.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-logo-link {
  display: inline-block;
}

.footer-logo {
  height: 36px;
  width: auto;
}

.footer-mission {
  color: var(--text-muted);
  line-height: 1.6;
  font-size: 0.82rem;
  margin: 0;
}

.footer-social {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.25rem;

  a {
    color: var(--text-muted);
    display: flex;
    align-items: center;
    transition: color 0.2s;

    &:hover {
      color: var(--cgwiregreen);
    }
  }
}

/* ── Generic column ──────────────────────────────────────────────────────────── */
.footer-col {
  padding-top: 0.25rem;
}

/* FAQ column: second row, spans the full grid width */
.footer-col--faq {
  grid-column: 1 / -1;
  grid-row: auto;
  order: 999;
  border-top: 1px solid var(--pg-border, #eee);
  padding-top: 1.5rem;

  /* Links wrap on one line instead of stacking */
  .footer-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 2rem;
  }
}

/* ── Titles ──────────────────────────────────────────────────────────────────── */
.footer-title {
  color: var(--cgwiregreen);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.72rem;
  margin-bottom: 1.25rem;
  padding: 0;
}

/* ── Link lists ──────────────────────────────────────────────────────────────── */
.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    margin-bottom: 0.65rem;
  }

  a {
    color: var(--text-main);
    text-decoration: none;
    transition: color 0.15s;

    &:hover {
      color: var(--cgwiregreen);
      text-decoration: underline;
    }
  }
}

/* ── Copyright bar ───────────────────────────────────────────────────────────── */
.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.85rem 1.5rem;
  max-width: 100%;
  text-align: center;

  @media (max-width: 560px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 0.85rem 0;
  }
}

.footer-copyright {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.78rem;
  text-align: center;
}
</style>
