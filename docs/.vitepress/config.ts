import { defineConfig } from 'vitepress'
import sidebarByLang from './sidebar.json'

export default defineConfig({
  // ...
  themeConfig: {
    sidebar: {
      // Для каждой статьи показываем все 3 языковые версии
      ...Object.fromEntries(
        sidebarByLang.ru.map(item => [
          item.link.replace(/\/(ru|en|tt)$/, '/'),
          sidebarByLang.ru.flatMap((_, i) => [
            sidebarByLang.ru[i],
            sidebarByLang.en[i],
            sidebarByLang.tt[i],
          ].filter(Boolean))
        ])
      )
    }
  }
} )
