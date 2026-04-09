import { resolve } from 'node:path'
import { defineConfig } from 'vocs'
import { mythosSidebar } from './docs/sidebar'

export default defineConfig({
  title: 'Claude Mythos Preview',
  titleTemplate: '%s – Claude Mythos Preview System Card',
  description: 'Bilingual web edition of the Claude Mythos Preview System Card in Vocs',
  sidebar: mythosSidebar,
  vite: {
    publicDir: resolve(process.cwd(), 'public'),
  },
  topNav: [
    {
      text: 'English',
      link: '/en',
    },
    {
      text: '한국어',
      link: '/ko',
    },
  ],
})
