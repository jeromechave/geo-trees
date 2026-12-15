import { createApp, h } from 'vue'
import SiteFooter from '@/components/SiteFooter.vue'
import '@/styles/fonts.css'
import '@/styles/commons.scss'

// Mounts a page, followed by the footer shared by all pages
export function mountPage(Page) {
  createApp({ render: () => [h(Page), h(SiteFooter)] }).mount('#app')
}
