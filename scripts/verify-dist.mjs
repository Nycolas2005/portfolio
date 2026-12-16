// Verificacao do build estatico: sobe um servidor efemero servindo dist/,
// faz requisicoes a si mesmo, confere os assets e as ancoras, e encerra.
import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
}

const server = http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent((req.url || '/').split('?')[0])
    if (p === '/' || p.endsWith('/')) p += 'index.html'
    const full = join(dist, p)
    const data = await readFile(full)
    res.writeHead(200, { 'Content-Type': types[extname(full)] || 'application/octet-stream' })
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end('not found')
  }
})

const get = (path) =>
  new Promise((resolve) => {
    http
      .get({ host: '127.0.0.1', port: server.address().port, path }, (r) => {
        let body = ''
        r.on('data', (c) => (body += c))
        r.on('end', () => resolve({ status: r.statusCode, type: r.headers['content-type'], body }))
      })
      .on('error', (e) => resolve({ status: 0, error: e.message }))
  })

server.listen(0, '127.0.0.1', async () => {
  const idx = await get('/')
  const html = idx.body || ''
  const jsMatch = html.match(/src="(\.\/assets\/[^"]+\.js)"/)
  const cssMatch = html.match(/href="(\.\/assets\/[^"]+\.css)"/)
  const jsRes = jsMatch ? await get(jsMatch[1].slice(1)) : { status: 0 }
  const cssRes = cssMatch ? await get(cssMatch[1].slice(1)) : { status: 0 }

  const checks = {
    'index HTTP 200': idx.status === 200,
    'lang pt-BR': /lang="pt-BR"/.test(html),
    'titulo ok': /Nycolas Davi/.test(html) && /Desenvolvedor Full Stack/.test(html),
    'assets relativos': /\.\/assets\//.test(html),
    'js carrega': jsRes.status === 200,
    'css carrega': cssRes.status === 200,
  }

  // o conteudo das secoes vive no bundle JS (SPA), confere ancoras-chave la
  const js = jsRes.body || ''
  const anchors = ['agilizamais', 'experiencia', 'projetos', 'tecnologias', 'contato']
  for (const a of anchors) checks[`ancora #${a} no bundle`] = js.includes(a)
  checks['acao Ler estudo de caso'] = js.includes('Ler estudo de caso')
  checks['posicionamento Full Stack'] = js.includes('FULL STACK DEVELOPER')
  checks['stack Minha stack'] = js.includes('Minha stack.')
  checks['sem metricas nao confirmadas'] = !/700 contribui|mais de 700/i.test(js)
  checks['responsabilidades Banese'] = js.includes('Desenvolvimento Full Stack') && js.includes('Azure AI Foundry')
  // acentuacao UTF-8 preservada no bundle
  checks['acentos UTF-8 (á/ç)'] = /Trajetória|contribuições|análise/.test(js)

  let ok = true
  for (const [k, v] of Object.entries(checks)) {
    console.log(`${v ? 'PASS' : 'FAIL'}  ${k}`)
    if (!v) ok = false
  }
  // tamanho do css para sanidade
  const s = await stat(join(dist, cssMatch ? cssMatch[1].slice(2) : 'assets'))
    .then((x) => x.size)
    .catch(() => 0)
  console.log(`CSS bytes: ${s}`)
  server.close()
  process.exit(ok ? 0 : 1)
})
