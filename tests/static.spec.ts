import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

for (const release of ['.', 'dist']) {
  test('jogos estáticos via toque em /prototypes/ (' + release + ')', async ({ browser }) => {
    const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 800 } });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const external: string[] = [];
    await page.route(/^https?:/, (r) => {
      external.push(r.request().url());
      return r.abort();
    });
    await page.route('https://games.test/prototypes/**', async (route) => {
      const name = new URL(route.request().url()).pathname.slice('/prototypes/'.length);
      if (!/^(published\/)?[\w.-]+\.(js|html)$/.test(name)) return route.abort();
      const body = await readFile(release + '/' + name);
      await route.fulfill({
        body,
        contentType: name.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8',
      });
    });
    await page.goto('https://games.test/prototypes/index.html');
    for (const link of ['expedition', 'fabrica-de-tonicos']) {
      await page.locator('a[href="' + link + '.html"]').tap();
      await expect(page.locator('canvas#game-canvas')).toBeVisible();
      if (link === 'expedition') {
        await page.locator('[data-act=startTut]').tap();
        await expect(page.locator('#map')).toHaveAttribute('data-view', 'iso');
        await page.locator('.mapnode.tut-target').tap();
        await page.locator('#camera-toggle').tap();
        await expect(page.locator('#map')).toHaveAttribute('data-view', 'front');
        await expect(page.locator('#lesson')).toHaveAccessibleName(/Um sinal/);
      } else {
        await page.getByRole('button', { name: 'Pular para o Mercado', exact: true }).tap();
        await page.locator('#btn-pause').tap();
        await expect(page.locator('#modal-pause')).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      await page.goBack();
    }
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
    await page.close();
  });
}
