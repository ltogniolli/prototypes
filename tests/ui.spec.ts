import { test, expect } from '@playwright/test';
test('diálogos usam o layout da engine por toque e teclado', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 360, height: 640 }, hasTouch: true });
  await page.goto('/fabrica-de-tonicos.html');
  const actions = page.locator('[data-engine-dialog] button');
  await expect(actions).toHaveCount(2);
  await actions.last().tap();
  await page.keyboard.press('p');
  await expect(actions.first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(actions).toHaveCount(0);
  await page.goto('/expedition.html');
  await page.locator('[data-act=start]').tap();
  await expect(actions.first()).toHaveAccessibleName('Começar a operação');
  await actions.first().tap();
  await expect(page.locator('#overlay')).toBeHidden();
  await page.close();
});

test('manômetros e cartas usam o HUD com movimento reduzido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/fabrica-de-tonicos.html');
  await page.getByRole('button', { name: 'Pular para o Mercado', exact: true }).click();
  await page.keyboard.press('1');
  await expect(page.getByRole('meter', { name: 'Temperatura' })).toHaveAttribute('aria-valuenow', /^[1-9]/);
  await page.goto('/expedition.html');
  await page.locator('[data-act=startTut]').click();
  await expect(page.getByRole('button', { name: /Alpinista, Livre/ })).toHaveAttribute(
    'data-widget',
    'actionCard',
  );
});

test('um jogo sem layout HTML combina botão ancorado, HUD e diálogo da engine', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(async () => {
    const url = '/tests/widget-scene.ts';
    await import(url);
  });
  const launch = page.getByRole('button', { name: 'Abrir' });
  await expect(launch).toBeVisible();
  await launch.focus();
  await page.keyboard.press('Enter');
  const close = page.getByRole('button', { name: 'Fechar' });
  await expect(close).toBeFocused();
  await expect(launch).toHaveCount(0);
  await page.keyboard.press('Enter');
  await expect(launch).toBeFocused();
  await page.getByRole('button', { name: 'Mover' }).click();
  await expect.poll(async () => (await launch.boundingBox())?.x).toBeGreaterThan(700);
});

test('manuais da engine fecham e devolvem os comandos à partida', async ({ page }) => {
  await page.goto('/fabrica-de-tonicos.html');
  await page.locator('[data-act=market]').click();
  for (const name of ['Reações', 'Relíquias']) {
    await page.getByTitle(name === 'Reações' ? 'Caderno de Reações' : 'Relíquias Ativas').click();
    await page.locator('[data-engine-dialog] button').click({ timeout: 3000 });
    await page.keyboard.press('p');
    await expect(page.locator('#modal-pause')).toBeVisible();
    await page.keyboard.press('Escape');
  }
  await page.goto('/expedition.html');
  await page.locator('[data-act=start]').click();
  await page.locator('[data-act=begin]').click();
  await page.locator('[data-act=help]').click();
  await expect(page.getByRole('dialog', { name: 'Manual de campo' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#overlay')).toBeHidden();
});

test('cada jogo mantém a própria preferência de áudio', async ({ page }) => {
  await page.goto('/fabrica-de-tonicos.html');
  await page.locator('[data-act=market]').click();
  await page.locator('#btn-audio').click();
  await page.reload();
  await page.locator('[data-act=market]').click();
  await expect(page.locator('#btn-audio')).toHaveAttribute('aria-pressed', 'false');
  await page.goto('/expedition.html');
  await page.locator('[data-act=startTut]').click();
  await expect(page.locator('[data-act=sound]')).toHaveAccessibleName('Desligar som');
  await page.locator('[data-act=sound]').click();
  await page.reload();
  await page.locator('[data-act=startTut]').click();
  await expect(page.locator('[data-act=sound]')).toHaveAccessibleName('Ligar som');
});
