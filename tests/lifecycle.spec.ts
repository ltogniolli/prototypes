import { test, expect } from '@playwright/test';
for (const game of ['expedition', 'fabrica-de-tonicos']) {
  test(game + ' estabiliza os recursos após dez reinícios e entra em repouso', async ({ page }) => {
    test.setTimeout(150000);
    const expedition = game === 'expedition';
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.clock.install();
    await page.clock.pauseAt(new Date(Date.now() + 1500));
    await page.goto('/' + game + '.html?profile');
    const metrics = () =>
      page.evaluate(() => {
        const { frames, hudPaints, geometries, textures } =
          document.querySelector<HTMLCanvasElement>('#game-canvas')!.dataset;
        return { frames, hudPaints, geometries, textures };
      });
    const action = async (id: string) => page.locator('[data-act=' + id + ']').dispatchEvent('click');
    const resources = [];
    for (let i = 0; i <= 10; i++) {
      if (expedition) {
        await page.locator('#seed').fill('1729');
        await action('start');
        await action('begin');
      } else await action('market');
      await page.clock.runFor(64);
      const { geometries, textures } = await metrics();
      resources.push({ geometries, textures });
      if (i === 10) break;
      if (expedition) {
        await action('restart');
        await action('restartYes');
      } else {
        await page.locator('[title="Sair para o menu"]').dispatchEvent('click');
        await action('exit');
      }
    }
    expect(Number(resources[10].geometries)).toBeGreaterThan(0);
    expect(resources.slice(3)).toEqual(Array(8).fill(resources[2]));
    await page.keyboard.press('p');
    await page.clock.runFor(800);
    await page.waitForTimeout(350);
    await page.clock.runFor(250);
    const paused = await metrics();
    const calls = await page.locator('#game-canvas').getAttribute('data-draw-calls');
    // Fewer calls than the unbatched 0.4 workshop, even with the pause panel.
    expect(Number(calls)).toBeGreaterThan(0);
    expect(Number(calls)).toBeLessThan(22);
    await page.clock.runFor(3000);
    expect(await metrics()).toEqual(paused);
  });
}

test('desmontar durante o voo libera as instâncias e suas geometrias uma única vez', async ({ page }) => {
  await page.goto('/');
  const result = await page.evaluate(async () => {
    const path = '/tests/disposal.ts';
    return (await import(path)).closeFlight();
  });
  expect(result.total).toBeGreaterThan(0);
  expect(result.unique).toBe(result.total);
  expect(result.count).toBe(result.total);
  await expect(page.locator('#game-canvas')).toHaveCount(0);
});
