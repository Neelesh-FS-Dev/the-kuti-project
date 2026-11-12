import { test } from '@playwright/test'

// Screenshot matrix for the redesign audit and comparison.
// SHOT_DIR picks the output folder under tests/screenshots/ (e.g. before, after).
const DIR = process.env.SHOT_DIR ?? 'before'
const ROUTES = [['/', 'home'], ['/menu', 'menu'], ['/events', 'events'], ['/gallery', 'gallery'], ['/reels', 'reels'], ['/about', 'about'], ['/visit', 'visit'], ['/contact', 'contact']] as const
const PORTRAIT = [360, 390, 768, 1024, 1280, 1440]
const LANDSCAPE: [number, number][] = [[844, 390], [667, 375]]

for (const [route, name] of ROUTES) {
  for (const w of PORTRAIT) {
    test(`shot ${name} portrait ${w}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(route)
      await page.waitForLoadState('networkidle').catch(() => undefined)
      await page.screenshot({ path: `tests/screenshots/${DIR}/${name}-${w}.png`, fullPage: true })
    })
  }
  for (const [w, h] of LANDSCAPE) {
    test(`shot ${name} landscape ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(route)
      await page.waitForLoadState('networkidle').catch(() => undefined)
      await page.screenshot({ path: `tests/screenshots/${DIR}/${name}-landscape-${w}.png`, fullPage: true })
    })
  }
}
