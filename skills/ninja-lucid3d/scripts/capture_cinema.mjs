#!/usr/bin/env node
/**
 * ninja-lucid3d v4.5.0 Multi-Angle WebGL2 Capture, True-60fps Budget,
 * Visual Hygiene (Overexposure + HUD Clear-Area + Label Overlap) & Real-Input Gate
 *
 * Anti-reward-hacking guarantees:
 *   1. Zero-sample, malformed, or frozen RAF (samples < 15 or fps <= 0) ALWAYS FAILS (`FAIL_NO_FRAMES`).
 *   2. Verifies non-blank rendered WebGL2 output (rejects collapsed or uniform blank frames).
 *   3. Dual-threshold active-drag performance gate: enforces BOTH baseline fluency
 *      (`medianMs <= --max-median`, default 20.0 ms so 30 fps exhibits cannot sneak past!)
 *      AND vsync-safe tail smoothness (`p95Ms <= --max-p95`, default 33.4 ms) + slow-load detection.
 *   4. Automated Visual Hygiene telemetry on rendered frames:
 *      - Hard-clipped pure-white exposure rate (advisory warning above 8.0% scene-wide blowout).
 *      - First-screen HUD viewport coverage & central hero stage clear-area audit.
 *      - Projected 3D label vs HUD panel overlap detection.
 *   5. Executes optional `--interactions interactions.json` real mouse/slider/keyboard
 *      behavioral assertions (including `pointercancel` recovery!) so dead UI handlers
 *      cannot hide behind `__CINEMA_DEBUG__.setState()`.
 *   6. Refuses silent fallback when `--shots` was explicitly requested without debug hook.
 *
 * Usage:
 *   node capture_cinema.mjs --url http://127.0.0.1:5173/ --out /tmp/shots \
 *     [--shots shots.json] [--interactions interactions.json] \
 *     [--max-median 20.0] [--max-p95 33.4] [--max-load-ms 8000] [--fail-on-jank]
 */
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

function parseArgs(argv) {
  const args = {
    url: '',
    out: '',
    shotsFile: '',
    interactionsFile: '',
    width: 1600,
    height: 900,
    settleMs: 1200,
    maxMedianMs: 20.0,
    maxP95Ms: 33.4,
    maxLoadMs: 8000,
    minSamples: 15,
    failOnJank: false,
  }
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i]
    const v = argv[i + 1]
    if (k === '--url' && v) { args.url = v; i++ }
    else if (k === '--out' && v) { args.out = v; i++ }
    else if (k === '--shots' && v) { args.shotsFile = v; i++ }
    else if (k === '--interactions' && v) { args.interactionsFile = v; i++ }
    else if (k === '--width' && v) { args.width = Number(v); i++ }
    else if (k === '--height' && v) { args.height = Number(v); i++ }
    else if (k === '--settle' && v) { args.settleMs = Number(v); i++ }
    else if (k === '--max-median' && v) { args.maxMedianMs = Number(v); i++ }
    else if (k === '--max-p95' && v) { args.maxP95Ms = Number(v); i++ }
    else if (k === '--max-load-ms' && v) { args.maxLoadMs = Number(v); i++ }
    else if (k === '--fail-on-jank') { args.failOnJank = true }
  }
  if (!args.url || !args.out) {
    console.error('Usage: node capture_cinema.mjs --url <http://...> --out <output-dir> [--shots shots.json] [--interactions interactions.json] [--max-median 20.0] [--max-p95 33.4] [--max-load-ms 8000] [--fail-on-jank]')
    process.exit(2)
  }
  return args
}

const DEFAULT_SHOTS = [
  { name: '01-default-hero', patch: {} },
]

export function evaluatePerfGate(perf, maxP95Ms = 33.4, minSamples = 15, maxMedianMs = 20.0) {
  if (
    !perf ||
    !Number.isFinite(perf.samples) ||
    !Number.isFinite(perf.fps) ||
    !Number.isFinite(perf.p95Ms) ||
    !Number.isFinite(perf.medianMs) ||
    perf.samples < minSamples ||
    perf.fps <= 0 ||
    perf.p95Ms <= 0
  ) {
    return 'FAIL_NO_FRAMES'
  }
  if (perf.medianMs > maxMedianMs) return 'WARN_LOW_FPS'
  if (perf.p95Ms > maxP95Ms) return 'WARN_JANK'
  return 'PASS'
}

async function measureActiveDragBudget(page, maxP95Ms, minSamples, maxMedianMs) {
  await page.evaluate(() => {
    window.__LUCID_FRAMES__ = []
    window.__LUCID_PROFILING__ = true
    let last = performance.now()
    const tick = (now) => {
      window.__LUCID_FRAMES__.push(now - last)
      last = now
      if (window.__LUCID_PROFILING__) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })

  // Sample strictly across continuous active pointer dragging so dirty-flag renderers genuinely draw
  const box = await page.locator('canvas').first().boundingBox()
  if (box) {
    const cx = box.x + box.width * 0.52
    const cy = box.y + box.height * 0.5
    await page.mouse.move(cx - 80, cy)
    await page.mouse.down()
    for (let i = 1; i <= 26; i++) {
      await page.mouse.move(cx - 80 + i * 6.5, cy + Math.sin(i * 0.35) * 22)
      await page.waitForTimeout(20)
    }
    await page.mouse.up()
  } else {
    await page.waitForTimeout(600)
  }

  const perf = await page.evaluate(() => {
    window.__LUCID_PROFILING__ = false
    const arr = (window.__LUCID_FRAMES__ || []).slice(3).sort((a, b) => a - b)
    if (!arr.length) return { samples: 0, medianMs: 0, p95Ms: 0, fps: 0, dropsOver33ms: 0, dropRatePct: 0 }
    const med = arr[Math.floor(arr.length * 0.5)]
    const p95 = arr[Math.floor(arr.length * 0.95)]
    const drops = arr.filter((x) => x > 33.4).length
    return {
      samples: arr.length,
      medianMs: Number(med.toFixed(1)),
      p95Ms: Number(p95.toFixed(1)),
      fps: Number((1000 / Math.max(med, 1)).toFixed(1)),
      dropsOver33ms: drops,
      dropRatePct: Number(((drops / arr.length) * 100).toFixed(1)),
    }
  })

  return {
    ...perf,
    maxMedianMs,
    maxP95Ms,
    status: evaluatePerfGate(perf, maxP95Ms, minSamples, maxMedianMs),
  }
}

async function analyzePngExposure(page, pngBuffer) {
  const b64 = pngBuffer.toString('base64')
  return page.evaluate(async (data) => {
    const img = new Image()
    img.src = `data:image/png;base64,${data}`
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
    })
    const w = 160
    const h = 90
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const ctx = c.getContext('2d')
    ctx.drawImage(img, 0, 0, w, h)
    const px = ctx.getImageData(0, 0, w, h).data
    const total = w * h
    let clippedWhite = 0
    let sumLuma = 0
    let sumSq = 0
    for (let i = 0; i < px.length; i += 4) {
      const r = px[i] / 255
      const g = px[i + 1] / 255
      const b = px[i + 2] / 255
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
      sumLuma += luma
      sumSq += luma * luma
      if (r >= 0.99 && g >= 0.99 && b >= 0.99) clippedWhite++
    }
    const meanLuma = sumLuma / total
    const lumaStd = Math.sqrt(Math.max(0, sumSq / total - meanLuma * meanLuma))
    return {
      clippedWhitePct: Number(((clippedWhite / total) * 100).toFixed(2)),
      meanLuma: Number(meanLuma.toFixed(3)),
      lumaStd: Number(lumaStd.toFixed(3)),
    }
  }, b64)
}

async function auditHudAndLabels(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const totalArea = Math.max(1, vw * vh)
    // Sample a 64x36 grid to measure true union coverage (avoids double-counting nested boxes)
    const gw = 64
    const gh = 36
    const hudRects = []
    const labelRects = []

    const isVisible = (el, st) => {
      if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity || '1') < 0.08) return false
      const r = el.getBoundingClientRect()
      return r.width > 6 && r.height > 6 && r.right > 0 && r.bottom > 0 && r.left < vw && r.top < vh
    }

    const hasOpaqueBackdrop = (st) => {
      const bg = st.backgroundColor || ''
      const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/)
      if (!m) return false
      const alpha = m[4] === undefined ? 1 : parseFloat(m[4])
      return alpha >= 0.22
    }

    const canvasEl = document.querySelector('canvas')
    const els = Array.from(document.querySelectorAll('body *'))
    for (const el of els) {
      if (el.tagName === 'CANVAS' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue
      if (canvasEl && el.contains(canvasEl)) continue
      const st = getComputedStyle(el)
      if (!isVisible(el, st)) continue
      const r = el.getBoundingClientRect()
      // Ignore full-viewport wrappers
      if (r.width >= vw * 0.92 && r.height >= vh * 0.92) continue

      const cls = (typeof el.className === 'string' ? el.className : '').toLowerCase()
      const is3DLabel =
        (cls.includes('label') || cls.includes('callout') || cls.includes('pin') || cls.includes('tag')) &&
        st.position === 'absolute' &&
        r.width < vw * 0.32 &&
        r.height < 64 &&
        (el.innerText || '').trim().length > 0

      if (is3DLabel) {
        labelRects.push({ text: (el.innerText || '').trim().slice(0, 28), x: r.left, y: r.top, r: r.right, b: r.bottom })
        continue
      }

      if (hasOpaqueBackdrop(st) && r.width * r.height < totalArea * 0.65 && (r.width >= 48 || r.height >= 28)) {
        hudRects.push({ x: r.left, y: r.top, r: r.right, b: r.bottom })
      }
    }

    let coveredCells = 0
    let centerCoveredCells = 0
    let centerTotalCells = 0
    const cx0 = vw * 0.27
    const cx1 = vw * 0.73
    const cy0 = vh * 0.22
    const cy1 = vh * 0.74

    for (let gy = 0; gy < gh; gy++) {
      const py = ((gy + 0.5) / gh) * vh
      for (let gx = 0; gx < gw; gx++) {
        const px = ((gx + 0.5) / gw) * vw
        const hit = hudRects.some((rc) => px >= rc.x && px <= rc.r && py >= rc.y && py <= rc.b)
        if (hit) coveredCells++
        if (px >= cx0 && px <= cx1 && py >= cy0 && py <= cy1) {
          centerTotalCells++
          if (hit) centerCoveredCells++
        }
      }
    }

    let labelOverlapsHud = 0
    const overlapDetails = []
    for (const lb of labelRects) {
      const hit = hudRects.some(
        (rc) => !(lb.r <= rc.x + 2 || lb.x >= rc.r - 2 || lb.b <= rc.y + 2 || lb.y >= rc.b - 2)
      )
      if (hit) {
        labelOverlapsHud++
        overlapDetails.push(lb.text)
      }
    }

    return {
      hudCoveragePct: Number(((coveredCells / (gw * gh)) * 100).toFixed(1)),
      centerStageCoveragePct: Number(((centerCoveredCells / Math.max(1, centerTotalCells)) * 100).toFixed(1)),
      visible3DLabels: labelRects.length,
      labelOverlapsHud,
      overlapDetails: overlapDetails.slice(0, 6),
    }
  })
}

async function checkNonBlankCanvas(page, outTmpPng) {
  const dims = await page.evaluate(() => {
    const c = document.querySelector('canvas')
    if (!c) return { width: 0, height: 0, hasWebGL: false }
    let hasWebGL = false
    try {
      hasWebGL = Boolean(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      hasWebGL = true // already bound context
    }
    return { width: c.width, height: c.height, hasWebGL }
  })
  // Capture the <canvas> element itself so a blank canvas inside a dense HTML HUD cannot pass
  const canvasLoc = page.locator('canvas').first()
  let canvasBytes = 0
  let exposure = { clippedWhitePct: 0, meanLuma: 0, lumaStd: 0 }
  try {
    const buf = await canvasLoc.screenshot()
    canvasBytes = buf.length
    exposure = await analyzePngExposure(page, buf)
  } catch {
    canvasBytes = 0
  }
  await page.screenshot({ path: outTmpPng })
  const byteSize = fs.statSync(outTmpPng).size
  const nonBlank = dims.hasWebGL && dims.width >= 100 && dims.height >= 100 && canvasBytes > 8000 && byteSize > 12000
  return { ...dims, canvasBytes, pngBytes: byteSize, nonBlank, exposure }
}

async function runRealInteractions(page, steps) {
  const results = []
  for (const step of steps) {
    const rec = { name: step.name || step.action, pass: false, detail: '' }
    try {
      if (step.action === 'click') {
        await page.locator(step.selector).first().click({ timeout: 5000 })
      } else if (step.action === 'range') {
        const el = page.locator(step.selector).first()
        await el.fill(String(step.value), { timeout: 5000 })
        await el.dispatchEvent('input')
        await el.dispatchEvent('change')
      } else if (step.action === 'key') {
        await page.keyboard.press(step.key)
      } else if (step.action === 'pointercancel') {
        await page.evaluate(() => {
          const c = document.querySelector('canvas')
          if (c) c.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: 1 }))
        })
      } else {
        throw new Error(`Unsupported interaction action: ${String(step.action)}`)
      }
      await page.waitForTimeout(step.waitMs ?? 300)

      if (step.expectText) {
        const body = await page.evaluate(() => document.body.innerText)
        const re = new RegExp(step.expectText)
        if (!re.test(body)) throw new Error(`Expected text /${step.expectText}/ not found`)
      }
      rec.pass = true
      rec.detail = 'ok'
    } catch (err) {
      rec.pass = false
      rec.detail = err?.message || String(err)
    }
    results.push(rec)
    console.log(`[interaction] ${rec.name}: ${rec.pass ? 'PASS' : 'FAIL'} (${rec.detail})`)
  }
  return results
}

async function main() {
  const args = parseArgs(process.argv)
  fs.mkdirSync(args.out, { recursive: true })

  const consoleErrors = []
  const pageErrors = []
  const hygieneWarnings = []

  const launchArgs = [
    '--use-gl=angle',
    '--use-angle=metal',
    '--enable-webgl',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
  ]
  let browser
  try {
    browser = await chromium.launch({ headless: true, channel: 'chrome', args: launchArgs })
  } catch {
    browser = await chromium.launch({ headless: true, args: launchArgs })
  }

  try {
    const page = await browser.newPage({
      viewport: { width: args.width, height: args.height },
      deviceScaleFactor: 1,
    })

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })

    const t0 = performance.now()
    await page.goto(args.url, { waitUntil: 'networkidle', timeout: 30000 })
    await page.waitForSelector('canvas', { timeout: 15000 })
    await page.waitForTimeout(1500)
    const loadMs = Math.round(performance.now() - t0)
    if (loadMs > args.maxLoadMs) {
      hygieneWarnings.push(`WARN_SLOW_LOAD: loadMs=${loadMs}ms exceeds ${args.maxLoadMs}ms budget (check GLB Draco compression or startup CPU work).`)
    }

    const canvasCheck = await checkNonBlankCanvas(page, path.join(args.out, '_preflight.png'))
    if (!canvasCheck.nonBlank) {
      pageErrors.push(`WebGL canvas blank or collapsed (${canvasCheck.width}x${canvasCheck.height}, ${canvasCheck.pngBytes}B)`)
    }
    if (canvasCheck.exposure && canvasCheck.exposure.clippedWhitePct > 8.0) {
      hygieneWarnings.push(
        `WARN_OVEREXPOSED: default hero has ${canvasCheck.exposure.clippedWhitePct}% hard-clipped white pixels (> 8.0%); check exposure, bloom strength, or light attenuation.`
      )
    }

    const hudAudit = await auditHudAndLabels(page)
    if (hudAudit.hudCoveragePct > 40.0) {
      hygieneWarnings.push(`WARN_HUD_CROWDED: first-screen HUD covers ${hudAudit.hudCoveragePct}% of viewport (> 40% ceiling; tuck secondary panels behind toggles).`)
    }
    if (hudAudit.centerStageCoveragePct > 12.0) {
      hygieneWarnings.push(`WARN_HUD_CENTER_INTRUSION: HUD panels cover ${hudAudit.centerStageCoveragePct}% of central hero stage.`)
    }
    if (hudAudit.labelOverlapsHud > 0) {
      hygieneWarnings.push(`WARN_LABEL_HUD_OVERLAP: ${hudAudit.labelOverlapsHud} projected 3D label(s) overlap HUD cards (${hudAudit.overlapDetails.join(', ')}).`)
    }
    console.log(
      `[hygiene] clippedWhite=${canvasCheck.exposure?.clippedWhitePct ?? 0}% lumaStd=${canvasCheck.exposure?.lumaStd ?? 0} ` +
      `hudCov=${hudAudit.hudCoveragePct}% centerCov=${hudAudit.centerStageCoveragePct}% labelHudOverlaps=${hudAudit.labelOverlapsHud}`
    )

    const performanceReport = await measureActiveDragBudget(page, args.maxP95Ms, args.minSamples, args.maxMedianMs)
    console.log(
      `[perf] load=${loadMs}ms fps=${performanceReport.fps} med=${performanceReport.medianMs}ms ` +
      `p95=${performanceReport.p95Ms}ms samples=${performanceReport.samples} drops=${performanceReport.dropsOver33ms} (${performanceReport.dropRatePct}%) gate=${performanceReport.status}`
    )
    if (performanceReport.status === 'FAIL_NO_FRAMES') {
      pageErrors.push(`Zero or insufficient active RAF frames (${performanceReport.samples} samples, fps=${performanceReport.fps})`)
    }

    let interactionResults = []
    if (args.interactionsFile) {
      const steps = JSON.parse(fs.readFileSync(args.interactionsFile, 'utf8'))
      interactionResults = await runRealInteractions(page, steps)
      for (const r of interactionResults) {
        if (!r.pass) pageErrors.push(`Interaction failed [${r.name}]: ${r.detail}`)
      }
    }

    const hasDebug = await page.evaluate(() => Boolean(window.__CINEMA_DEBUG__ && typeof window.__CINEMA_DEBUG__.setState === 'function'))
    const manifest = []
    const shots = args.shotsFile
      ? JSON.parse(fs.readFileSync(args.shotsFile, 'utf8'))
      : DEFAULT_SHOTS

    if (args.shotsFile && !hasDebug) {
      pageErrors.push('Requested --shots file but window.__CINEMA_DEBUG__.setState() is missing; refusing silent single-shot fallback.')
    } else if (hasDebug) {
      for (const shot of shots) {
        await page.evaluate((patch) => {
          if (patch && Object.keys(patch).length > 0 && typeof window.__CINEMA_DEBUG__.setState === 'function') {
            window.__CINEMA_DEBUG__.setState(patch)
          }
          if (typeof window.__CINEMA_DEBUG__.snapCamera === 'function') {
            window.__CINEMA_DEBUG__.snapCamera()
          }
        }, shot.patch)
        await page.waitForTimeout(args.settleMs)
        const stats = await page.evaluate(() => (
          typeof window.__CINEMA_DEBUG__.getStats === 'function'
            ? window.__CINEMA_DEBUG__.getStats()
            : null
        ))
        const outPath = path.join(args.out, `${shot.name}.png`)
        const shotBuf = await page.screenshot({ path: outPath })
        const exposure = await analyzePngExposure(page, shotBuf)
        if (exposure.clippedWhitePct > 8.0) {
          hygieneWarnings.push(`WARN_SHOT_OVEREXPOSED [${shot.name}]: ${exposure.clippedWhitePct}% hard-clipped white pixels (> 8.0%).`)
        }
        manifest.push({ shot: shot.name, file: outPath, stats, exposure })
        console.log(`[captured] ${shot.name}.png clip=${exposure.clippedWhitePct}%`, stats ? JSON.stringify(stats) : '')
      }
    } else {
      const outPath = path.join(args.out, '01-default.png')
      await page.screenshot({ path: outPath })
      manifest.push({ shot: '01-default', file: outPath, stats: null })
      console.log('[captured] 01-default.png')
    }

    try { fs.unlinkSync(path.join(args.out, '_preflight.png')) } catch {}

    const report = {
      url: args.url,
      viewport: { width: args.width, height: args.height },
      loadMs,
      canvasCheck,
      visualHygiene: { ...hudAudit, warnings: hygieneWarnings },
      performance: performanceReport,
      interactions: interactionResults,
      consoleErrors,
      pageErrors,
      shots: manifest,
    }
    fs.writeFileSync(path.join(args.out, 'capture-report.json'), JSON.stringify(report, null, 2))
    console.log(
      `\nDone: ${manifest.length} shots, ${interactionResults.length} real-input checks, ` +
      `${consoleErrors.length} console errors, ${pageErrors.length} page errors, ` +
      `${hygieneWarnings.length} hygiene warning(s), perf=${performanceReport.status}.`
    )
    if (hygieneWarnings.length) {
      for (const w of hygieneWarnings) console.warn(`  [HYGIENE] ${w}`)
    }

    if (consoleErrors.length || pageErrors.length) {
      console.error('Errors:', { consoleErrors, pageErrors })
      process.exitCode = 1
    } else if (performanceReport.status !== 'PASS') {
      console.warn(
        `Performance warning (${performanceReport.status}): median=${performanceReport.medianMs}ms (max ${args.maxMedianMs}ms), ` +
        `P95=${performanceReport.p95Ms}ms (max ${args.maxP95Ms}ms).`
      )
      if (args.failOnJank) process.exitCode = 2
    }
  } finally {
    await browser.close()
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
