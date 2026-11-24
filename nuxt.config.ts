// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'motion-v/nuxt'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      meta: [
        {
          name: 'google-site-verification',
          content: 'HsjiFn3PW3VJEX7sUEAdc4uT5FKk8LThb1IidkjEfcs'
        }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://edwardomondi.github.io',
    name: 'Edward Omondi - Software Engineer',
    description:
      'Portfolio of Edward Omondi, a full-stack software engineer in Nairobi, Kenya, building production platforms with Nuxt, Spring Boot, Jakarta EE, Keycloak and Kotlin.',
    defaultLocale: 'en'
  },

  compatibilityDate: '2024-11-01',

  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  robots: {
    groups: [
      {
        userAgent: ['*'],
        allow: ['/']
      }
    ]
  }
})
