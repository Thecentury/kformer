import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync('index.html', 'utf8').replace(
  /src="(assets\/[\w-]+\.webp)"/g,
  (_, path) => 'src="data:image/webp;base64,' + readFileSync(path).toString('base64') + '"'
).replace(
  /<script src="(art|world|levels|game)\.js"><\/script>/g,
  (_, name) => '<script>\n' + readFileSync(name + '.js', 'utf8') + '\n</script>'
)
writeFileSync('Белоснежка.html', html)
