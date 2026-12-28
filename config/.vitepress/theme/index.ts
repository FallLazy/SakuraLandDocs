// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'

// Image viewer
import imageViewer from 'vitepress-plugin-image-viewer'
import vImageViewer from 'vitepress-plugin-image-viewer/lib/vImageViewer.vue'
import { useRoute } from 'vitepress';

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'home-hero-actions-before-actions': () =>
        h('div', { class: 'hero-version-row' }, [
          h('span', { class: 'hero-version' }, '1.21.1 NeoForge + Paper. sakuraland-mc.xyz')
        ])
    })
  },
  enhanceApp({ app, router, siteData }) {
    app.component('vImageViewer', vImageViewer)
  },
  setup() {
    const route = useRoute()
    imageViewer(route)
  }
} satisfies Theme
