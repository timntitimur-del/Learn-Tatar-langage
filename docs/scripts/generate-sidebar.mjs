import fs from 'node:fs'
import path from 'node:path'

const docsDir = 'docs'
const langs = ['ru', 'en', 'tt']
const sidebarByLang = { ru: [], en: [], tt: [] }

const entries = fs.readdirSync(docsDir, { withFileTypes: true })
  .filter(e => e.isDirectory() && !e.name.startsWith('.'))
  .sort((a, b) => a.name.localeCompare(b.name))

for (const entry of entries) {
  for (const lang of langs) {
    const file = path.join(docsDir, entry.name, `${lang}.md`)
    if (!fs.existsSync(file)) continue

    const content = fs.readFileSync(file, 'utf8')
    const match = content.match(/^title:\s*(.+)$/m)
    const title = match ? match[1].trim() : entry.name

    sidebarByLang[lang].push({
      text: title,
      link: `/${entry.name}/${lang}`
    })
  }
}

fs.writeFileSync(
  'docs/.vitepress/sidebar.json',
  JSON.stringify(sidebarByLang, null, 2)
)

console.log('✅ sidebar.json:',
  Object.fromEntries(langs.map(l => [l, sidebarByLang[l].length])))
