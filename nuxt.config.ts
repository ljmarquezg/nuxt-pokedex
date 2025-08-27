// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@storyblok/nuxt',
    '@nuxt/ui'
  ],
  components: true,
  css: ['~/assets/css/main.css'],
  build: {
    extractCSS: true
  },
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
      autoprefixer: {},
    },
  },
  storyblok: {
    accessToken: 'OHdWwL4QyiTMaZThuI2dLwtt',
    apiOptions: {
      region: 'eu',
    },
  },
  devtools: { enabled: true },
  compatibilityDate: '2025-07-15',
  ui: {
    prefix: 'Nuxt',
  },
  eslint: {
    config: {
      stylistic: true, // <---
    },
  },
  // typescript: {
  //   typeCheck: true
  // },
  imports: {
    dirs: ['~/types'] // Auto-import from /types
  }
})