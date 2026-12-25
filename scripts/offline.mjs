// 把 Vite 输出的单入口页面做成可直接打开的 HTML，保留依赖的授权声明。
import { readFile, writeFile } from 'node:fs/promises'

const html = await readFile('dist/index.html', 'utf8')
const script = html.match(/<script [^>]*src="(\.\/assets\/[^"]+\.js)"[^>]*><\/script>/)
const style = html.match(/<link [^>]*href="(\.\/assets\/[^"]+\.css)"[^>]*>/)
if (!script || !style) throw new Error('未找到 Vite 生成的脚本或样式')
const js = await readFile('dist/' + script[1], 'utf8')
const css = await readFile('dist/' + style[1], 'utf8')
if (!js.includes('data:image/jpeg;base64,')) throw new Error('星云纹理未内嵌，请检查 assetsInlineLimit')

const notices = await Promise.all(['react', 'react-dom', 'scheduler'].map(async name =>
  name + '\n' + await readFile('node_modules/' + name + '/LICENSE', 'utf8')
))
notices.unshift('Rosette Nebula Web\n' + await readFile('LICENSE', 'utf8'))
const inline = html
  .replace(style[0], () => '<style>' + css + '</style>')
  .replace(script[0], () => '<script type="module">' + js.replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace('</head>', () => '<!--\n' + notices.join('\n') + '-->\n</head>')
await writeFile('dist/rosette-nebula.html', inline)
