import { test } from '@playwright/test'

// Banner and rest-of-home screenshots. SHOT_DIR picks tests/screenshots/<dir>.
const DIR = process.env.SHOT_DIR ?? 'banner-before'
const PORTRAIT = [360, 390, 768, 1024, 1280, 1440]

for (const w of PORTRAIT) {
  test(`banner portrait ${w}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForLoadState('networkidle').catch(() => undefined)
    await page.locator('main section').first().screenshot({ path: `tests/screenshots/${DIR}/banner-${w}.png` })
  })
}

test('banner landscape 844x390', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.waitForLoadState('networkidle').catch(() => undefined)
  await page.locator('main section').first().screenshot({ path: `tests/screenshots/${DIR}/banner-landscape-844x390.png` })
})

// Every section below the banner, at desktop and phone widths, for the regression check.
for (const w of [390, 1440]) {
  test(`rest of home ${w}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForLoadState('networkidle').catch(() => undefined)
    const count = await page.locator('main > section').count()
    for (let i = 1; i < count; i++) {
      await page.locator('main > section').nth(i).scrollIntoViewIfNeeded()
      await page.locator('main > section').nth(i).screenshot({ path: `tests/screenshots/${DIR}/rest/section-${i}-${w}.png` })
    }
  })
}
