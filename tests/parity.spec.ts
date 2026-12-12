import { test, expect, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';

const reference = '85318f9';
type Game = 'expedition' | 'factory';
const pageName = (game: Game) => (game === 'expedition' ? game : 'fabrica-de-tonicos');

// Instrument only the test response. Both versions receive the same inputs,
// elapsed time and random stream; one copy always comes from the original commit.
async function fixture(page: Page, game: Game, original: boolean) {
  await page.clock.install({ time: new Date('2025-01-01T09:00:00Z') });
  await page.clock.pauseAt(new Date('2025-01-01T09:00:02Z'));
  await page.addInitScript(() => {
    let seed = 123;
    window.resetRandom = () => {
      seed = 123;
    };
    Math.random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  });
  const hooks =
    game === 'expedition'
      ? 'window.probe={ state:()=>G, tick:(dt)=>{step(dt);render()}, tutorial:()=>tut?.i, choice:()=>ui, draft:()=>draft };'
      : 'window.probe={ state:()=>state, tick:(dt)=>{if(!state.paused)stepGame(dt)}, practice:' +
        (original ? 'startPractice' : 'simulation.startPractice,colors:lastColors') +
        ' };';
  if (original) {
    const html = execFileSync('git', ['show', reference + ':' + pageName(game) + '.html'], {
      encoding: 'utf8',
    });
    await page.route('**/' + pageName(game) + '.html', (r) =>
      r.fulfill({ contentType: 'text/html', body: html.replace('</script>', hooks + '</script>') }),
    );
  } else {
    await page.route('**/games/' + game + '/game.ts*', async (r) => {
      const response = await r.fetch();
      await r.fulfill({ response, body: (await response.text()) + '\n' + hooks });
    });
  }
  await page.goto('/' + pageName(game) + '.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.probe, null, { polling: 50 });
  await page.evaluate(() => window.resetRandom());
}
declare global {
  interface Window {
    probe: any;
    resetRandom: () => void;
  }
}
async function click(page: Page, selector: string) {
  await page.locator(selector).first().dispatchEvent('click');
}

async function expedition(page: Page) {
  await click(page, '[data-act=start]');
  await click(page, '[data-act=begin]');
  const open = await page.evaluate(
    () =>
      window.probe.state().missions.find((m: any) => !m.closed && window.probe.state().nodes[m.node].known)
        .node,
  );
  await click(page, '#dyn [data-node="' + open + '"]');
  await click(page, '#cards [data-unit]');
  await click(page, '[data-act=send]');
  const states = [];
  for (const ticks of [1, 100, 450, 150]) {
    states.push(
      await page.evaluate((n) => {
        for (let i = 0; i < n; i++) window.probe.tick(0.2);
        const { seed, t, phase, jobs, pool, missions, factions, metrics } = window.probe.state();
        return { seed, t, phase, jobs, pool, missions, factions, metrics };
      }, ticks),
    );
  }
  return states;
}
async function factory(page: Page) {
  await page.evaluate(() => {
    document.getElementById('modal-start')!.classList.add('hidden');
    window.probe.practice();
  });
  const states = [];
  for (const key of ['1', '2', ' ', 'g']) {
    await page.keyboard.press(key === ' ' ? 'Space' : key);
    states.push(
      await page.evaluate(() => {
        for (let i = 0; i < 81; i++) window.probe.tick(0.1);
        const { orders, shelf, modules, lines, stats, turnCash, mode } = window.probe.state();
        // The port keeps the same colors outside the simulation.
        const snapshot = lines.map((line: unknown, i: number) =>
          window.probe.colors?.[i] ? { ...(line as object), liqColor: window.probe.colors[i] } : line,
        );
        return { orders, shelf, modules, lines: snapshot, stats, turnCash, mode };
      }),
    );
  }
  expect(states[2].lines[0].status).toBe('ready');
  expect(states[3].shelf[1]?.id).toBe(states[2].lines[0].readyBatch.id);
  return states;
}
for (const game of ['expedition', 'factory'] as const) {
  test(game + ' reproduz a partida do protótipo', async ({ browser }) => {
    const runs = [];
    for (const original of [true, false]) {
      const page = await browser.newPage();
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await fixture(page, game, original);
      runs.push(await (game === 'expedition' ? expedition : factory)(page));
      expect(errors).toEqual([]);
      await page.close();
    }
    expect(runs[1]).toEqual(runs[0]);
    if (game === 'expedition') {
      const last = runs[1].at(-1);
      if (!last || !('phase' in last)) throw new Error('Faltou o estado final do Expedition');
      expect(last.phase).toBe('checkpoint');
      expect(last.metrics.sent).toBeGreaterThan(0);
    }
  });
}
test('prólogo e troca de câmera preservam seleção e sessão', async ({ page }, info) => {
  await fixture(page, 'expedition', false);
  await click(page, '[data-act=startTut]');
  const camp = await page.evaluate(() => window.probe.state().factions[0].camp);
  await click(page, '#dyn [data-node="' + camp + '"]');
  await click(page, '.mapnode.tut-target');
  const selected = await page.evaluate(() => window.probe.choice().mission);
  expect(selected).not.toBeNull();
  for (const view of ['Vista isométrica', 'Vista frontal']) {
    await page.locator('#camera-toggle').click({ force: true });
    await expect(page.locator('#camera-toggle')).toHaveText(view);
    expect(await page.evaluate(() => window.probe.choice().mission)).toBe(selected);
  }
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.clock.runFor(48);
    await page.screenshot({ path: info.outputPath('expedition-' + width + '.png') });
  }
});

test('prólogo completo, recompensa e início da campanha', async ({ page }) => {
  await fixture(page, 'expedition', false);
  await page.getByRole('button', { name: 'Jogar prólogo →' }).click();
  for (let i = 0; i < 10; i++) {
    const stage = await page.evaluate(() => window.probe.tutorial());
    if (stage === 6) break;
    await page.locator('.tut-target').first().click();
  }
  expect(await page.evaluate(() => window.probe.tutorial())).toBe(6);
  const active = await page.evaluate(() => window.probe.state().jobs);
  expect(active.length).toBeGreaterThan(0);
  await page.locator('#camera-toggle').click();
  expect(await page.evaluate(() => window.probe.state().jobs)).toEqual(active);
  await page.locator('#camera-toggle').click();
  await page.evaluate(() => {
    for (let i = 0; i < 170; i++) window.probe.tick(0.2);
  });
  const claims = await page.evaluate(() => window.probe.state().claims);
  expect(claims.length).toBeGreaterThan(0);
  await page.locator('#camera-toggle').click();
  expect(await page.evaluate(() => window.probe.state().claims)).toEqual(claims);
  await page.locator('#camera-toggle').click();
  while ((await page.evaluate(() => window.probe.tutorial())) === 7) {
    await page.locator('.tut-target').first().click();
  }
  await page.locator('[data-act=tutEnd]').click();
  await page.locator('[data-act=begin]').click();
  expect(await page.evaluate(() => window.probe.state().scripted)).toBe(false);
  expect(await page.evaluate(() => localStorage.getItem('expedition-tutorial-v2'))).toBe('done');
});

test('Fábrica: tutorial por ponteiro, entrega e fim do turno real', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await fixture(page, 'factory', false);
  await page.getByRole('button', { name: 'Abrir a Oficina (Tutorial)' }).click();
  await page.locator('#tut-card button').last().click();
  await page.locator('#mod-serpentina').click();
  await page.locator('#mod-injetor').click();
  await page.locator('#line-0 .btn-bottle').click();
  await page.evaluate(() => {
    for (let i = 0; i < 50; i++) window.probe.tick(0.1);
  });
  expect(await page.evaluate(() => window.probe.state().tutStep)).toBe(4);
  await page.locator('#orders-body .btn-deliver').click();
  expect(await page.evaluate(() => window.probe.state().tutStep)).toBe(5);
  for (const key of ['1', '4', '6', 'Space', '2', '3', 'Space']) await page.keyboard.press(key);
  await page.evaluate(() => {
    for (let i = 0; i < 70; i++) window.probe.tick(0.1);
  });
  expect(await page.evaluate(() => window.probe.state().tutStep)).toBe(8);
  const id = await page.evaluate(() => window.probe.state().lines[1].readyBatch.id);
  await page.locator('#line-1 .store').click();
  expect(await page.evaluate(() => window.probe.state().shelf[0].id)).toBe(id);
  await page.locator('#orders-body .btn-deliver').click();
  await page.clock.fastForward(500);
  expect(await page.evaluate(() => window.probe.state().tutStep)).toBe(9);
  await page.locator('#slot-0 .pour').click();
  expect(await page.evaluate(() => window.probe.state().lines[1].base.id)).toBe(id);
  await page.keyboard.press('2');
  await page.keyboard.press('Space');
  await page.evaluate(() => {
    for (let i = 0; i < 30; i++) window.probe.tick(0.1);
  });
  await page.keyboard.press('e');
  expect(await page.evaluate(() => window.probe.state().tutStep)).toBe(12);
  await page.locator('#tut-next-btn').click();
  expect(await page.locator('#toast-stack').textContent()).toContain('Extrato do Mestre');
  await page.locator('#practice-banner button').click();
  expect(await page.locator('#toast-stack').textContent()).toBe('');
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => window.probe.state().mode)).toBe('real');
  await page.evaluate(() => {
    for (let i = 0; i < 80; i++) window.probe.tick(0.1);
  });
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.clock.runFor(48);
    await page.screenshot({ path: info.outputPath('oficina-' + width + '.png') });
  }
  await page.evaluate(() => {
    for (let i = 0; i < 901; i++) window.probe.tick(0.1);
  });
  await expect(page.getByRole('dialog', { name: 'Despejo' })).toBeVisible();
  await page.getByRole('button', { name: 'Nova Partida' }).click();
  expect(await page.evaluate(() => window.probe.state().timeLeft)).toBe(90);
  expect(errors).toEqual([]);
});

test('Expedition pausado deixa o HUD e o mapa em repouso', async ({ page }) => {
  await fixture(page, 'expedition', false);
  await click(page, '[data-act=start]');
  await click(page, '[data-act=begin]');
  await page.keyboard.press('p');
  await page.clock.runFor(500);
  await page.waitForTimeout(400);
  await page.clock.runFor(80);
  await expect(page.locator('#notice')).toContainText('Pausado');
  const frames = () =>
    page.evaluate(() => Number(document.querySelector('#game-canvas')?.getAttribute('data-frames')));
  const start = await frames();
  expect(start).toBeGreaterThan(0);
  await page.clock.runFor(1500);
  expect(await frames()).toBe(start);
});
