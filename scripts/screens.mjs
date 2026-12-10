import { spawn, spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const opt = (name) => {
  const i = args.indexOf(name)
  return i === -1 ? undefined : args[i + 1]
}
const outDir = resolve(opt('--out') ?? '.redesign/shots')
let url = opt('--url')
const port = Number(opt('--port') ?? 4174)
const WIDTHS = [1440, 1024, 768, 390]
const THEMES = ['dark', 'light']

let server
function killServer() {
  if (!server) return
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' })
  else server.kill('SIGTERM')
  server = undefined
}

async function start() {
  if (spawnSync('npm run build', { shell: true, stdio: 'inherit' }).status !== 0) throw new Error('build falhou')
  server = spawn(`npm run preview -- --port ${port} --strictPort`, { shell: true, stdio: 'ignore' })
  const target = `http://localhost:${port}/`
  const end = Date.now() + 30000
  while (Date.now() < end) {
    try {
      if ((await fetch(target)).ok) return target
    } catch {}
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error('preview não subiu')
}

async function main() {
  if (!url) url = await start()
  mkdirSync(outDir, { recursive: true })
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch({ channel: 'msedge' }))
  try {
    for (const theme of THEMES) {
      for (const width of WIDTHS) {
        const height = width === 390 ? 844 : width === 768 ? 1024 : width === 1024 ? 768 : 900
        const context = await browser.newContext({ viewport: { width, height } })
        await context.addInitScript((t) => {
          try {
            localStorage.setItem('theme', t)
          } catch {}
        }, theme)
        const page = await context.newPage()
        await page.goto(url, { waitUntil: 'networkidle' })
        await page.waitForTimeout(2500)
        await page.screenshot({ path: `${outDir}/${theme}-${width}-fold.png` })
        const h = await page.evaluate(() => document.documentElement.scrollHeight)
        for (let y = 0; y <= h; y += 400) {
          await page.evaluate((yy) => window.scrollTo(0, yy), y)
          await page.waitForTimeout(80)
        }
        await page.waitForTimeout(1200)
        await page.evaluate(() => window.scrollTo(0, 0))
        await page.waitForTimeout(300)
        await page.screenshot({ path: `${outDir}/${theme}-${width}-full.png`, fullPage: true })
        await context.close()
        console.log(`ok ${theme} ${width}`)
      }
    }
  } finally {
    await browser.close()
    killServer()
  }
}

main().catch((e) => {
  killServer()
  console.error(e)
  process.exit(1)
})
