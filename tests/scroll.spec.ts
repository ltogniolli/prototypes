import { expect, test, type Locator, type Page } from '@playwright/test';

const bar = (area: Locator) => area.getByRole('scrollbar');
const value = (rail: Locator) => rail.getAttribute('aria-valuenow').then(Number);

async function dragToEnd(page: Page, rail: Locator) {
  await expect(rail).toBeInViewport();
  const { x, y, width, height } = (await rail.boundingBox())!;
  const vertical = height > width;
  const point = (fraction: number) =>
    [x + width * (vertical ? 0.5 : fraction), y + height * (vertical ? fraction : 0.5)] as const;
  await page.mouse.move(...point(0.04));
  await page.mouse.down();
  await page.mouse.move(...point(1), { steps: 6 });
  await page.mouse.up();
  await expect(rail).toHaveAttribute('aria-valuenow', '100');
}

test('o diálogo permite arrastar até o fim e voltar ao início pelo teclado', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 455 });
  await page.goto('/expedition.html?seed=1729');
  const intro = page.getByRole('dialog');
  const rail = bar(intro);
  await expect(rail).toHaveAccessibleName(/Expedition/i);
  await expect(rail).toHaveAttribute('aria-orientation', 'vertical');
  await dragToEnd(page, rail);
  await expect(intro.locator('[data-act=start]')).toBeInViewport({ ratio: 1 });
  await rail.press('Home');
  await expect(rail).toHaveAttribute('aria-valuenow', '0');
  await page.screenshot({ path: info.outputPath('menu-rolagem.png') });
  await rail.press('PageDown');
  await expect.poll(() => value(rail)).toBeGreaterThan(0);
  await page.locator('[data-act=start]').click();
  await expect(page.locator('[data-act=begin]')).toBeVisible();
});

test('o atlas e a equipe rolam de forma independente sem selecionar nada', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/expedition.html?seed=1729');
  for (const act of ['start', 'begin']) await page.locator('[data-act=' + act + ']').click();
  const team = bar(page.locator('#cards')),
    map = bar(page.locator('#map'));
  await expect(team).toHaveAttribute('aria-orientation', 'horizontal');
  await expect(map).toHaveAttribute('aria-orientation', 'horizontal');
  await map.press('Home');
  await dragToEnd(page, team);
  await expect(page.locator('[data-unit]').last()).toBeInViewport({ ratio: 0.98 });
  await expect(map).toHaveAttribute('aria-valuenow', '0');
  await page.screenshot({ path: info.outputPath('atlas-rolagem.png') });
  await map.press('ArrowRight');
  await expect.poll(() => value(map)).toBeGreaterThan(0);
  await expect(page.locator('[data-unit][aria-pressed=true]')).toHaveCount(0);
  await expect(page.locator('#mission-panel')).toBeHidden();
  await team.press('Home');
  await team.hover();
  await page.mouse.wheel(0, 100);
  await expect.poll(() => value(team)).toBeGreaterThan(0);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(team).toBeHidden();
  await expect(map).toBeHidden();
});

test('a bancada sincroniza a rolagem nativa, os atalhos e o indicador ao redimensionar', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1180, height: 566 });
  await page.goto('/fabrica-de-tonicos.html?seed=1729');
  await page.locator('[data-act=market]').click();
  const bench = page.locator('.bench-body'),
    rail = bar(bench);
  await expect(rail).toHaveAccessibleName(/Bancada/i);
  await dragToEnd(page, rail);
  await expect(page.locator('#mods-grid button').last()).toBeInViewport({ ratio: 0.98 });
  await page.screenshot({ path: info.outputPath('bancada-rolagem.png') });
  await bench.evaluate((el) => (el.scrollTop = 0));
  await expect(rail).toHaveAttribute('aria-valuenow', '0');
  await rail.press('End');
  await expect(rail).toHaveAttribute('aria-valuenow', '100');
  await rail.press('Tab');
  await expect(rail).not.toBeFocused();
  await expect(page.locator('#line-0')).toHaveAttribute('aria-pressed', 'true');
  await page.setViewportSize({ width: 390, height: 275 });
  await expect(rail).toBeHidden({ timeout: 1200 });
  await expect(page.getByRole('navigation')).toBeVisible();
});

for (const game of ['expedition', 'fabrica-de-tonicos']) {
  test(game + ' começa o diálogo curto com o foco dentro da área de leitura', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 326 });
    await page.goto('/' + game + '.html?seed=1729');
    const intro = page.getByRole('dialog');
    await expect(intro).toBeVisible();
    expect(await intro.evaluate((el) => el.scrollTop)).toBe(0);
    await expect(page.locator(':focus')).toBeInViewport({ ratio: 1, timeout: 1200 });
    await page.keyboard.press('Enter');
    await expect(intro).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toBeInViewport({ ratio: 0.95, timeout: 1200 });
  });
}

test('deslizar a barra do mapa por toque preserva a seleção e a rolagem da equipe', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 800 } });
  await page.goto('/expedition.html?seed=1729');
  for (const act of ['start', 'begin']) await page.locator('[data-act=' + act + ']').tap();
  const map = bar(page.locator('#map'));
  await expect(map).toBeVisible();
  await page.locator('#map').evaluate((el) => (el.scrollLeft = 0));
  await expect(map).toHaveAttribute('aria-valuenow', '0');
  const r = (await map.boundingBox())!;
  const session = await page.context().newCDPSession(page);
  for (let i = 0; i <= 6; i++)
    await session.send('Input.dispatchTouchEvent', {
      type: i === 0 ? 'touchStart' : 'touchMove',
      touchPoints: [{ x: r.x + 10 + (i * (r.width - 20)) / 6, y: r.y + r.height / 2 }],
    });
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(map).toHaveAttribute('aria-valuenow', '100');
  await expect(bar(page.locator('#cards'))).toHaveAttribute('aria-valuenow', '0');
  await expect(page.locator('#mission-panel')).toBeHidden();
  await page.close();
});
