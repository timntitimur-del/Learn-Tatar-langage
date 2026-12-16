import { defineConfig } from 'vitepress'
import sidebarByLang from './sidebar.json' // генерируется скриптом

export default defineConfig({
  // Название сайта (отображается в шапке и title)
  title: 'Learn Tatar',
  description: 'Изучение татарского языка',

  // Базовый путь для GitHub Pages (обязательно с именем репозитория)
  base: '/Learn-Tatar-langage/',

  // Тёмная тема по умолчанию (как на втором скриншоте)
  appearance: 'dark',

  // Убирает .html из URL (ссылки будут вида /alphabet/ru)
  cleanUrls: true,

  // Игнорировать "мёртвые" ссылки при сборке
  ignoreDeadLinks: true,

  themeConfig: {
    // Верхнее меню навигации
    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Статьи', link: '/alphabet/ru' }
    ],

    // Боковое меню: используем сгенерированный sidebar.json.
    // Ключ '/:path/' означает, что для каждой статьи будет свой сайдбар.
    sidebar: {
      // Статьи лежат в папках вида docs/<article>/, поэтому
      // сопоставляем префикс пути с массивом пунктов меню.
      // Для простоты показываем все статьи в одном списке.
      '/': sidebarByLang.ru.map((item, i) => ({
        text: item.text,
        items: [
          { text: 'Русский', link: `/article/${i + 1}/ru` }, // fallback
          // ... но лучше использовать реальные ссылки из sidebar.json
        ]
      }))
    },

    // Ссылки на соцсети в шапке (необязательно)
    socialLinks: [
      { icon: 'telegram', link: 'https://t.me/learntat' }
    ],


    footer: {
      message: 'Non-commercial educational project. Materials are provided for learning purposes only.',
      copyright: '© 2025-2026 Татарча өйрән | Learn Tatar language'
    }
  }
})
