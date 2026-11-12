import { test, expect, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROUTES = ['/', '/menu', '/events', '/gallery', '/reels', '/about', '/visit', '/contact']

// Third-party font and map requests can fail offline. Those are not app errors.
const ignorable = (text: string) => /ERR_|Failed to load resource|fonts\.g|google/i.test(text)

function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error' && !ignorable(m.text())) errors.push(m.text())
  })
  return errors
}

test.describe('routes', () => {
  for (const route of ROUTES) {
    test(`${route} loads with no console errors and no horizontal scroll`, async ({ page }) => {
      const errors = collectErrors(page)
      const res = await page.goto(route)
      expect(res?.status()).toBe(200)
      await expect(page.locator('h1').first()).toBeVisible()
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(1)
      expect(errors).toEqual([])
    })
  }

  test('unknown route shows the not-found page', async ({ page }) => {
    await page.goto('/no-such-page')
    await expect(page.getByText("This page didn't make the calendar.")).toBeVisible()
  })
})

test('keyboard can reach the menu link from the skip link', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Menu' })).toBeFocused()
})

test('week board shows seven days and highlights today', async ({ page }) => {
  await page.goto('/events')
  const board = page.locator('ol').filter({ has: page.getByText('Today') })
  await expect(board.locator('> li')).toHaveCount(7)
  await expect(page.getByText('Today', { exact: true })).toHaveCount(1)
})

test('menu tabs are URL-driven and show TBC prices', async ({ page }) => {
  await page.goto('/menu?tab=food')
  await expect(page.getByRole('tab', { name: 'Food' })).toHaveAttribute('data-state', 'active')
  await expect(page.getByText('₹ TBC').first()).toBeVisible()
})

test('reel dialog opens on click, does not autoplay, and closes with Escape', async ({ page }) => {
  await page.goto('/reels')
  await page.getByRole('button', { name: /^Play / }).first().click()
  const video = page.locator('video')
  await expect(video).toBeVisible()
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true)
  await page.keyboard.press('Escape')
  await expect(page.locator('video')).toHaveCount(0)
})

test('lightbox moves with the arrow keys', async ({ page }) => {
  await page.goto('/gallery')
  await page.getByRole('button', { name: /^Open photo:/ }).first().click()
  await expect(page.getByText(/\(1 of \d+\)/)).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByText(/\(2 of \d+\)/)).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByText(/\(1 of \d+\)/)).toBeVisible()
})

test('contact form shows errors and focuses the first invalid field, then succeeds', async ({ page }) => {
  await page.goto('/contact')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByRole('alert').first()).toBeVisible()
  await expect(page.locator('#name')).toBeFocused()
  await page.locator('#name').fill('Asha Rao')
  await page.locator('#contact').fill('asha@example.com')
  await page.locator('#message').fill('Do you host private bookings on weekdays?')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText("Thanks, we'll reply soon.")).toBeVisible()
})

test('reduced motion: no pinned scroll, no smooth-scroll class', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto('/')
  await expect(page.locator('h1').first()).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(false)
  expect(await page.locator('.pin-spacer').count()).toBe(0)
  await ctx.close()
})

test('desktop: chapters are stacked bands, nothing is pinned', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Morning' })).toBeVisible()
  expect(await page.locator('.pin-spacer').count()).toBe(0)
})

test('week board: seven days on mobile and on desktop, with Next up', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/events')
    const board = page.locator('ol').filter({ has: page.getByText('Today') })
    await expect(board.locator('> li')).toHaveCount(7)
    await expect(page.getByText('Next up')).toBeVisible()
  }
})

test('mobile menu opens as a sheet, closes on Escape and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const trigger = page.getByRole('button', { name: 'Open menu' })
  await trigger.click()
  const sheet = page.getByRole('dialog', { name: 'Menu' })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByRole('link', { name: 'Events' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(sheet).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test('reel posters keep their 9:16 proportions at mobile and desktop', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/reels')
    const box = await page.locator('button[aria-label^="Play "] img').first().boundingBox()
    expect(box).not.toBeNull()
    expect(Math.abs(box!.width / box!.height - 9 / 16)).toBeLessThan(0.02)
  }
})

test('reduced motion: rise and fade animations do not run', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto('/')
  const duration = await page.locator('h1').first().evaluate((el) => getComputedStyle(el).animationDuration)
  expect(parseFloat(duration)).toBeLessThanOrEqual(0.001)
  await ctx.close()
})

test('axe: no serious or critical accessibility violations on any route', async ({ page }) => {
  const axeSource = readFileSync(join(process.cwd(), 'node_modules/axe-core/axe.min.js'), 'utf8')
  for (const route of ROUTES) {
    await page.goto(route)
    await page.addScriptTag({ content: axeSource })
    const result = await page.evaluate(async () => {
      // @ts-expect-error axe is injected at runtime
      const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'] })
      return r.violations
        .filter((v: { impact: string }) => v.impact === 'serious' || v.impact === 'critical')
        .map((v: { id: string; impact: string; nodes: { target: string[] }[] }) => ({
          id: v.id,
          impact: v.impact,
          targets: v.nodes.map((n) => n.target.join(' ')).slice(0, 3),
        }))
    })
    expect(result, `${route}`).toEqual([])
  }
})

test.describe('home banner', () => {
  const banner = (page: Page) => page.getByRole('region', { name: 'Welcome to kuti' })
  test('one h1, two working buttons, and the label scrolls to the week board', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('region', { name: 'Welcome to kuti' })).toBeVisible()
    await banner(page).getByRole('link', { name: 'See the menu' }).click()
    await expect(page).toHaveURL(/\/menu$/)
    await page.goto('/')
    await banner(page).getByRole('link', { name: "This week's events" }).click()
    await expect(page).toHaveURL(/\/events$/)
    await page.goto('/')
    await banner(page).getByRole('link', { name: 'This week at kuti' }).click()
    await expect(page).toHaveURL(/#week-heading$/)
    await expect(page.locator('#week-heading')).toBeInViewport()
    expect(errors).toEqual([])
  })

  test('keyboard reaches the label and both buttons, with a visible focus ring', async ({ page }) => {
    await page.goto('/')
    await banner(page).getByRole('link', { name: 'This week at kuti' }).focus()
    await expect(banner(page).getByRole('link', { name: 'This week at kuti' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(banner(page).getByRole('link', { name: 'See the menu' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(banner(page).getByRole('link', { name: "This week's events" })).toBeFocused()
    const outline = await banner(page).getByRole('link', { name: "This week's events" }).evaluate((el) => getComputedStyle(el).outlineStyle)
    expect(outline).not.toBe('none')
  })

  test('banner text is fully visible with reduced motion', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } })
    const page = await ctx.newPage()
    await page.goto('/')
    const opacity = await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity)
    expect(opacity).toBe('1')
    const anim = await page.locator('.banner-photo').evaluate((el) => getComputedStyle(el).animationName)
    expect(anim).toBe('none')
    await ctx.close()
  })

  test('banner has no horizontal scroll and the headline stays clear of the buttons at phone widths', async ({ page }) => {
    for (const [w, h] of [[360, 740], [390, 844], [844, 390]]) {
      await page.setViewportSize({ width: w, height: h })
      await page.goto('/')
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(1)
      const h1 = await page.locator('h1').boundingBox()
      const btn = await banner(page).getByRole('link', { name: 'See the menu' }).boundingBox()
      expect(h1 && btn && h1.y + h1.height <= btn.y + 1).toBe(true)
    }
  })
})
