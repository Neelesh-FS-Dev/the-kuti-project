import { test } from '@playwright/test'

// Screenshot matrix from the brief: 360, 390, 768, 1024, 1280 and 1440px.
const WIDTHS = [360, 390, 768, 1024, 1280, 1440]
const ROUTES = [['/', 'home'], ['/menu', 'menu'], ['/events', 'events'], ['/gallery', 'gallery']] as const

for (const width of WIDTHS) {
  for (const [route, name] of ROUTES) {
    test(`screenshot ${name} @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(route)
      await page.waitForLoadState('networkidle').catch(() => undefined)
      await page.screenshot({ path: `tests/screenshots/${name}-${width}.png`, fullPage: true })
    })
  }
}
