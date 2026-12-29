const siteUrl = 'https://touch-grass.bureau1217.ch'
const title = 'Touch_Grass'
const description = 'A workshop for disobedient websites that sense, depend, react and change.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/__main.scss'],
  app: {
    head: {
      title,
      link: [
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon.png' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: title },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        // link previews need a full address
        { property: 'og:image', content: `${siteUrl}/og.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'TOUCH_GRASS written in orange and green stars' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    },
  },
  modules: [
    '@nuxt/content',
  ],
  content: {
    renderer: {
      anchorLinks: false,
    },
  },
  nitro: {
    preset: 'github-pages',
    output: {
      publicDir: 'docs',
    },
    // the group demos (public/demos/) are static pages of their own, copied as they are: not pages to prerender
    prerender: {
      ignore: ['/demos'],
    },
  },
})
