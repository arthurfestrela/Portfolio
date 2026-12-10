import { spawn, spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const opt = (name) => {
  const i = args.indexOf(name)
  return i === -1 ? undefined : args[i + 1]
}
const savePath = opt('--save')
const comparePath = opt('--compare')
let url = opt('--url')
const port = Number(opt('--port') ?? 4173)

if (!savePath && !comparePath) {
  console.error('uso: node scripts/content-guard.mjs (--save <arquivo> | --compare <arquivo>) [--url <url>] [--port 4173]')
  process.exit(2)
}

const THEMES = ['dark', 'light']
const ATTRS = ['href', 'alt', 'aria-label', 'placeholder', 'title']

const normalize = (s) =>
  s
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\d{2}:\d{2}:\d{2}\b/g, '{hh:mm:ss}')

let server
function killServer() {
  if (!server) return
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' })
  else server.kill('SIGTERM')
  server = undefined
}

async function waitFor(target, timeoutMs) {
  const end = Date.now() + timeoutMs
  while (Date.now() < end) {
    try {
      const r = await fetch(target)
      if (r.ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error(`servidor não respondeu em ${target}`)
}

async function startServer() {
  const build = spawnSync('npm run build', { shell: true, stdio: 'inherit' })
  if (build.status !== 0) throw new Error('npm run build falhou')
  server = spawn(`npm run preview -- --port ${port} --strictPort`, { shell: true, stdio: 'ignore' })
  const target = `http://localhost:${port}/`
  await waitFor(target, 30000)
  return target
}

async function collect(page) {
  return page.evaluate((attrs) => {
    const out = []
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement
        if (!p) return NodeFilter.FILTER_REJECT
        const tag = p.tagName
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT
        return NodeFilter.FILTER_ACCEPT
      },
    })
    for (let n = walker.nextNode(); n; n = walker.nextNode()) out.push({ kind: 'text', v: n.textContent ?? '' })
    for (const a of attrs) {
      for (const el of document.querySelectorAll(`[${a}]`)) {
        if (el.closest('head') && a !== 'title') continue
        out.push({ kind: a, v: el.getAttribute(a) ?? '' })
      }
    }
    for (const el of document.querySelectorAll('button[value], input[type="submit"], input[type="button"], input[type="reset"]')) {
      out.push({ kind: 'value', v: el.getAttribute('value') ?? '' })
    }
    const desc = document.querySelector('meta[name="description"]')
    if (desc) out.push({ kind: 'meta-description', v: desc.getAttribute('content') ?? '' })
    return { items: out, full: document.body.textContent ?? '' }
  }, ATTRS)
}

async function captureTheme(browser, target, theme) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await context.addInitScript((t) => {
    try {
      localStorage.setItem('theme', t)
    } catch {}
  }, theme)
  const page = await context.newPage()
  const lines = new Set()
  let full = ''
  const add = ({ items, full: f }) => {
    full += ' ' + f
    for (const { kind, v } of items) {
      const n = normalize(v)
      if (!n) continue
      lines.add(kind === 'text' ? `[${theme}] ${n}` : `[${theme}] @${kind}=${n}`)
    }
  }
  await page.goto(target, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(300)
  add(await collect(page))
  const start = Date.now()
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= height; y += 300) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y)
    await page.waitForTimeout(60)
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  const rest = 3000 - (Date.now() - start)
  if (rest > 0) await page.waitForTimeout(rest)
  add(await collect(page))
  await context.close()
  return { lines, full: normalize(full) }
}

async function main() {
  if (!url) url = await startServer()
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch({ channel: 'msedge' }))
  const all = new Set()
  const fullByTheme = {}
  try {
    for (const theme of THEMES) {
      const { lines, full } = await captureTheme(browser, url, theme)
      for (const l of lines) all.add(l)
      fullByTheme[theme] = full
    }
  } finally {
    await browser.close()
    killServer()
  }
  const sorted = [...all].sort((a, b) => a.localeCompare(b, 'pt-BR'))

  if (savePath) {
    const p = resolve(savePath)
    mkdirSync(dirname(p), { recursive: true })
    writeFileSync(p, sorted.join('\n') + '\n', 'utf8')
    console.log(`baseline salva: ${p} (${sorted.length} linhas)`)
    return
  }

  const before = readFileSync(resolve(comparePath), 'utf8').split('\n').filter(Boolean)
  const now = new Set(sorted)
  const missing = before.filter((l) => !now.has(l))
  const added = sorted.filter((l) => !before.includes(l))
  const fail = []
  const resplit = []
  for (const l of missing) {
    const m = l.match(/^\[(\w+)\] (.*)$/)
    const theme = m?.[1]
    const body = m?.[2] ?? l
    if (!body.startsWith('@') && theme && fullByTheme[theme]?.includes(body)) resplit.push(l)
    else fail.push(l)
  }
  const addedAria = added.filter((l) => /^\[\w+\] @aria-label=/.test(l))
  const addedOther = added.filter((l) => !/^\[\w+\] @aria-label=/.test(l))

  console.log(`baseline: ${before.length} linhas | atual: ${sorted.length} linhas`)
  if (resplit.length) {
    console.log(`\nAVISO — ${resplit.length} texto(s) com nó de texto redividido, mas presente(s) na página:`)
    for (const l of resplit) console.log('  ~ ' + l)
  }
  if (addedAria.length) {
    console.log(`\nINFO — ${addedAria.length} aria-label(s) novo(s):`)
    for (const l of addedAria) console.log('  + ' + l)
  }
  if (addedOther.length) {
    console.log(`\nAVISO — ${addedOther.length} linha(s) nova(s) que não são aria-label:`)
    for (const l of addedOther) console.log('  + ' + l)
  }
  if (fail.length) {
    console.log(`\nFALHA — ${fail.length} linha(s) sumiram ou mudaram:`)
    for (const l of fail) console.log('  - ' + l)
    process.exit(1)
  }
  console.log('\nOK — nenhum conteúdo perdido.')
}

main().catch((e) => {
  killServer()
  console.error(e)
  process.exit(1)
})
