import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const ROUTES = [
  { path: '/', h1: 'Une identité qui' },
  { path: '/foundations', h1: 'Les contraintes avant les formes.' },
  { path: '/tokens', h1: 'La couleur est une donnée vérifiable.' },
  { path: '/identity', h1: 'Une signature sombre, un seul accent.' },
]

for (const route of ROUTES) {
  test(`route ${route.path}`, async ({ page }) => {
    const response = await page.goto(route.path)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toContainText(route.h1)
  })

  test(`accessibilite ${route.path}`, async ({ page }) => {
    await page.goto(route.path)
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })
}

test('navigation, retour navigateur et lien d’évitement', async ({ page }) => {
  await page.goto('/tokens')
  await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('link', { name: /Identité/ }).click()
  await expect(page).toHaveURL(/\/identity$/)
  await page.goBack()
  await expect(page).toHaveURL(/\/tokens$/)
  await page.getByRole('link', { name: 'Aller au contenu' }).focus()
  await page.keyboard.press('Enter')
  expect(await page.evaluate(() => document.activeElement?.id)).toBe('main')
  expect(await page.locator('a[href="/components"], a[href="/themes"]').count()).toBe(0)
})
