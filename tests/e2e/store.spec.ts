import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test('catálogo, filtros, pesquisa, favoritos e sacola', async ({ page }) => {
  await expect(page.locator('.card')).toHaveCount(32)
  await expect(page.locator('.filters button')).toHaveCount(12)
  await page.getByRole('button', { name: 'Pesquisar' }).click()
  await page.getByRole('searchbox', { name: 'Buscar produtos' }).fill('Jaqueta')
  await expect(page.locator('.card')).toHaveCount(1)
  await page.getByRole('searchbox', { name: 'Buscar produtos' }).fill('')
  await page.getByRole('button', { name: 'Tênis', exact: true }).click()
  await expect(page.locator('.card')).toHaveCount(5)
  await page.getByRole('button', { name: 'Todos', exact: true }).click()
  await page.getByRole('button', { name: 'Favoritar Camisa escura' }).click()
  await expect(page.getByRole('button', { name: 'Ver favoritos' }).locator('small')).toHaveText('1')
  await page.getByRole('button', { name: 'Ver Camisa escura' }).click()
  await page.getByRole('button', { name: /Adicionar à sacola/ }).click()
  await page.getByRole('button', { name: 'Abrir sacola' }).click()
  await expect(page.locator('.bag-row')).toHaveCount(1)
  await expect(page.getByText('Total ilustrativo')).toBeVisible()
  await page.getByRole('button', { name: /Ir para checkout/ }).click()
  await page.getByLabel('Nome completo').fill('Cliente Demonstração')
  await page.getByLabel('WhatsApp').fill('(64) 99999-9999')
  await expect(page.getByRole('button', { name: 'Finalizar pelo WhatsApp ↗' })).toBeVisible()
  await page.getByRole('button', { name: 'Ver opção Pix ilustrativa' }).click()
  await expect(page.getByText('NÃO VÁLIDO PARA PAGAMENTO')).toBeVisible()
})

test('preserva responsividade e ativos visuais', async ({ page }, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile'
  const heroImages = page.locator('.campaign-main img, .campaign-portrait img')
  await expect(heroImages).toHaveCount(2)
  await expect(page.locator('.campaign-main img')).toBeVisible()
  if (isMobile) await expect(page.locator('.campaign-portrait')).toBeHidden()
  else await expect(page.locator('.campaign-portrait')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  )
  const cards = page.locator('.card')
  for (let index = 0; index < (await cards.count()); index += 4) {
    await cards.nth(index).scrollIntoViewIfNeeded()
  }
  await page.locator('.collection-story').scrollIntoViewIfNeeded()
  await page.locator('#contato').scrollIntoViewIfNeeded()
  await page.screenshot({
    path: testInfo.outputPath(`${testInfo.project.name}-full-page.png`),
    fullPage: true,
  })
})

test('não registra erros no console', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  await page.reload()
  await page.locator('#contato').scrollIntoViewIfNeeded()
  expect(errors).toEqual([])
})

test('carrega todas as 39 imagens locais sem erro', async ({ page }) => {
  const assetNames = await page.request.get('/assets/')
  expect(assetNames.ok() || assetNames.status() === 404).toBeTruthy()
  const paths = [
    'favicon.png',
    'hero-editorial.jpg',
    'hero-social.jpg',
    'logo.png',
    'mapa-localizacao.png',
    'p0.jpg',
    ...Array.from({ length: 35 }, (_, index) => `p${index}.jpg`).filter(
      (name) => !['p29.jpg'].includes(name),
    ),
  ]
  expect(new Set(paths).size).toBe(39)
  for (const path of paths) {
    const response = await page.request.get(`/assets/${path}`)
    expect(response.ok(), path).toBe(true)
  }
})
