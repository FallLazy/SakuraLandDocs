// @ts-expect-error vitepress-theme-sakura does not ship a declaration for this subpath.
import { type ThemeConfig } from 'vitepress-theme-sakura/.vitepress/config'
import { defineConfigWithTheme } from 'vitepress'
// @ts-expect-error vitepress-theme-sakura does not ship a declaration for this subpath.
import fixKatex from 'vitepress-theme-sakura/.vitepress/fix-katex'

const pagesBasePath = process.env.VITEPRESS_BASE_PATH || ''

// https://vitepress.dev/reference/site-config
export default defineConfigWithTheme<ThemeConfig>({
  base: pagesBasePath ? `${pagesBasePath.replace(/\/+$/, '')}/` : '/',
  srcDir: "..\\src",
  
  title: "SakuraLand",
  description: "Documentation of server",

  head: [
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.0.0/css/regular.min.css' }],
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.0.0/css/all.min.css' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Noto+Serif+SC' }],
    ['script', { src: 'https://cdn.jsdelivr.net/npm/@waline/client@1.5.4/dist/Waline.min.js' }],
    ['script', { src: 'https://cdn.jsdelivr.net/npm/katex@0.15.2/dist/katex.min.js' }],
    ['script', { src: 'https://cdn.jsdelivr.net/npm/katex@0.15.2/dist/contrib/auto-render.min.js' }],
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/katex@0.15.2/dist/katex.min.css' }],
  ],

  markdown: {
    theme: 'github-light',
    lineNumbers: true,
    config: md => { md.use(fixKatex) },
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    footer: {
      message: 'Выпущено под лицензией CC BY-NC-ND 4.0. Сделано при помощи VitePress.',
      copyright: 'Права от 2026 - настоящее время, Sakura Team.'
    },

    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Правила проекта', link: '/Rules/general' },
      { text: 'Фишки', link: '/Features/i' },
      { text: 'Модификации', link: '/Mods/i' },
      { text: 'Часто задаваемые вопросы', link: '/FAQ' },
    ],

    sidebar: [
      {
        text: 'Правила проекта',
        items: [
          { text: 'Общие правила', link: '/Rules/general' },
          { text: 'Правила общения', link: '/Rules/chat' },
          { text: 'Правила голосового чата', link: '/Rules/voice' },
          { text: 'Исключения из правил', link: '/Rules/exceptions' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
