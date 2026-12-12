import { test, expect, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';

const reference = '85318f9';
type Game = 'expedition' | 'factory';
const pageName = (game: Game) => (game === 'expedition' ? game : 'fabrica-de-tonicos');

// Instrument only the test response. Both versions receive the same inputs,
// elapsed time and random stream; one copy always comes from the original commit.
async function fixture(page: Page, game: Game, original: boolean, query = '') {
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
      await r.fulfill({
        response,
        body:
          (await response.text()) +
          '\n' +
          hooks +
          'window.probe.notify=()=>notices.push("Atualização da equipe","#88ddff",1200);',
      });
    });
  }
  await page.goto('/' + pageName(game) + '.html' + query, { waitUntil: 'domcontentloaded' });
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

async function expedition(page: Page, original: boolean) {
  await click(page, '[data-act=start]');
  await click(page, '[data-act=begin]');
  const open = await page.evaluate(
    () =>
      window.probe.state().missions.find((m: any) => !m.closed && window.probe.state().nodes[m.node].known)
        .node,
  );
  await click(page, (original ? '#dyn' : '#map') + ' [data-node="' + open + '"]');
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
      runs.push(await (game === 'expedition' ? expedition(page, original) : factory(page)));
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
  await expect(page.locator('#atlas,#terrain,#dyn')).toHaveCount(0);
  await page.clock.runFor(48);
  await page.locator('#map [data-node="' + camp + '"]').click();
  await page.locator('.mapnode.tut-target').click();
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
  await page.getByRole('button', { name: 'Iniciar campanha →' }).click();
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
  await expect(page.locator('.pipe-tube,.mod-name > svg')).toHaveCount(0);
  await page.locator('#mod-serpentina').click();
  await page.locator('#mod-injetor').click();
  await page.locator('#fire-0').click();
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
  const latest = await page.evaluate(() => window.probe.state().feed[0]);
  expect(latest).toEqual({ icon: 'gear', text: 'Ferro & Vapor fechou Bar do Vapor' });
  await expect(page.getByRole('group', { name: 'Telégrafo de Porto Vapor' })).toHaveAttribute(
    'aria-description',
    /Ferro & Vapor fechou Bar do Vapor/,
  );
  const id = await page.evaluate(() => window.probe.state().lines[1].readyBatch.id);
  await page.locator('#lines-grid .store:enabled').click();
  expect(await page.evaluate(() => window.probe.state().shelf[0].id)).toBe(id);
  await page.locator('#orders-body .btn-deliver').click();
  await page.clock.fastForward(500);
  expect(await page.evaluate(() => window.probe.state().tutStep)).toBe(9);
  await page.locator('#shelf-list .pour').click();
  expect(await page.evaluate(() => window.probe.state().lines[1].base.id)).toBe(id);
  await page.keyboard.press('2');
  await page.keyboard.press('Space');
  await page.evaluate(() => {
    for (let i = 0; i < 30; i++) window.probe.tick(0.1);
  });
  await page.keyboard.press('e');
  expect(await page.evaluate(() => window.probe.state().tutStep)).toBe(12);
  await page.locator('#tut-next-btn').click();
  await expect(page.getByRole('log', { name: 'Avisos da oficina' })).toContainText('Extrato do Mestre', {
    timeout: 800,
  });
  await expect(page.locator('#practice-banner')).toHaveAttribute('aria-description', /0\/3/);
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
    const header = await page.locator('header').boundingBox();
    expect(header!.height).toBe(width === 390 ? 126 : 58);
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

test('a escolha de pacote e tesouro libera uma única operação', async ({ page }) => {
  await fixture(page, 'expedition', false);
  await page.locator('#seed').fill('1729');
  await page.locator('[data-act=start]').click();
  await page.locator('[data-act=begin]').click();
  await page.evaluate(() => {
    for (let i = 0; i < 14; i++) window.probe.tick(10);
  });
  await page.setViewportSize({ width: 390, height: 800 });
  await page.clock.runFor(64);
  const next = page.locator('[data-act=continue]');
  await expect(next).toBeDisabled();
  await page.locator('[data-choice=pack-0]').click();
  await expect(next).toBeDisabled();
  await page.locator('[data-choice=treasure-0]').click();
  await expect(page.locator('[data-choice=pack-0]')).toHaveAttribute('aria-pressed', 'true');
  await next.click();
  const state = await page.evaluate(() => window.probe.state());
  expect(state.op).toBe(2);
  expect(state.treas).toHaveLength(1);
  expect(state.initialSeed).toBe(1729);
});
test('a oficina confirma uma melhoria e avança o turno', async ({ page }) => {
  await fixture(page, 'factory', false);
  await page.locator('[data-act=market]').click();
  await page.evaluate(() => {
    const state = window.probe.state();
    state.turnCash = state.goal + 5;
    state.timeLeft = 0.1;
    window.probe.tick(0.1);
  });
  await expect(page.locator('[data-choice=second]')).toBeDisabled();
  const pick = page.locator('[data-act=pick]');
  await expect(pick).toBeDisabled();
  await page.locator('[data-choice=offer-1]').click();
  await expect(pick).toBeEnabled();
  await pick.click();
  expect(await page.evaluate(() => window.probe.state().day)).toBe(2);
});
test('dois lotes em transferência mantêm a identidade ao pausar e redimensionar', async ({ page }) => {
  await fixture(page, 'factory', false);
  await page.locator('[data-act=market]').click();
  for (const key of ['2', '3', 'Space', 'Tab', '1', '4', 'Space']) await page.keyboard.press(key);
  const ids = await page.evaluate(() => {
    for (let i = 0; i < 115; i++) window.probe.tick(0.1);
    return window.probe.state().lines.map((line: { readyBatch: { id: number } }) => line.readyBatch.id);
  });
  await page.keyboard.press('g');
  await page.keyboard.press('g');
  await page.clock.runFor(80);
  await page.setViewportSize({ width: 390, height: 800 });
  await page.clock.runFor(80);
  await page.keyboard.press('p');
  await page.clock.runFor(600);
  const state = await page.evaluate(() => window.probe.state());
  expect(state.paused).toBe(true);
  expect(
    state.shelf
      .filter(Boolean)
      .map((b: { id: number }) => b.id)
      .sort(),
  ).toEqual(ids.sort());
});

test('o mesmo marcador responde a ponteiro e teclado nas duas câmeras', async ({ page }) => {
  await fixture(page, 'expedition', false);
  await page.locator('#seed').fill('1729');
  await click(page, '[data-act=start]');
  await click(page, '[data-act=begin]');
  await page.clock.runFor(64);
  const site = page.locator('#map button[aria-label*="prestígio"]').first();
  const target = await site.getAttribute('data-node');
  const marker = page.locator('#map [data-node="' + target + '"]');
  const pos = await marker.boundingBox();
  if (!pos) throw new Error('Marcador ausente');
  const x = pos.x + pos.width / 2,
    y = pos.y + pos.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 10, y);
  await page.mouse.up();
  expect(await page.evaluate(() => window.probe.choice().mission)).toBeNull();
  await page.mouse.click(x, y);
  const id = await page.evaluate(() => window.probe.choice().mission);
  expect(id).not.toBeNull();
  await page.keyboard.press('Escape');
  await page.locator('#camera-toggle').click();
  await page.clock.runFor(480);
  await marker.press('Enter');
  expect(await page.evaluate(() => window.probe.choice().mission)).toBe(id);
});

test('prólogo guiado mantém o alvo visível sem procurar por rolagem no celular', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 800 }, hasTouch: true });
  await fixture(page, 'expedition', false);
  await page.getByRole('button', { name: 'Jogar prólogo →' }).tap();
  for (let i = 0; i < 9; i++) {
    if ((await page.evaluate(() => window.probe.tutorial())) === 6) break;
    await page.clock.runFor(80);
    const target = page.locator('.tut-target').first();
    await expect(target).toBeInViewport({ ratio: 0.75, timeout: 1500 });
    expect(
      await target.evaluate((el) => {
        const b = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
      }),
      'alvo no passo ' + i,
    ).toBe(true);
    await target.tap({ timeout: 2000 });
  }
  expect(await page.evaluate(() => window.probe.tutorial())).toBe(6);
  await page.close();
});

for (const [width, height] of [
  [390, 800],
  [844, 390],
  [568, 320],
]) {
  test(
    'a oficina guia por toque da montagem ao reprocessamento sem encobrir a ação em ' + width,
    async ({ browser }, info) => {
      const page = await browser.newPage({ viewport: { width, height }, hasTouch: true });
      await fixture(page, 'factory', false);
      await page.getByRole('button', { name: 'Abrir a Oficina (Tutorial)' }).tap();
      const tap = async (selector: string) => {
        await page.clock.runFor(64);
        const target = page.locator(selector);
        const point = await target.evaluate((el) => {
          const b = el.getBoundingClientRect(),
            x = b.x + b.width / 2,
            y = b.y + b.height / 2;
          return { x, y, available: el.contains(document.elementFromPoint(x, y)) };
        });
        expect(point.available, selector + ' ' + JSON.stringify(point)).toBe(true);
        await page.touchscreen.tap(point.x, point.y);
      };
      const produce = async (line: number, ...modules: string[]) => {
        for (const id of modules) await tap('#mod-' + id);
        await tap('#fire-' + line);
      };
      const advance = async (ticks: number) =>
        page.evaluate((n) => {
          for (let i = 0; i < n; i++) window.probe.tick(0.1);
        }, ticks);
      const deliver = '#orders-body .btn-deliver:enabled';
      await tap('#tut-next-btn');
      await page.clock.runFor(64);
      await page.screenshot({ path: info.outputPath('montagem-' + width + '.png') });
      await produce(0, 'serpentina', 'injetor');
      await advance(50);
      await tap(deliver);
      await produce(0, 'caldeira', 'redutor', 'infusor');
      await produce(1, 'serpentina', 'injetor');
      await advance(70);
      await tap(deliver);
      await tap('#lines-grid .store:enabled');
      await page.clock.fastForward(500);
      await tap('#shelf-list .pour');
      await produce(1, 'serpentina');
      await advance(30);
      await tap(deliver);
      await page.clock.runFor(48);
      await page.screenshot({ path: info.outputPath('pratica-' + width + '.png') });
      await tap('#tut-next-btn');
      expect(await page.evaluate(() => window.probe.state().mode)).toBe('practice');
      await page.close();
    },
  );
}

test('placar e ficha apresentam o estado da equipe sem alterar a seleção', async ({ page }, info) => {
  await fixture(page, 'expedition', false);
  await click(page, '[data-act=start]');
  await click(page, '[data-act=begin]');
  const overview = page.locator('#overview');
  await expect(overview).toHaveAttribute('aria-description', /PLACAR.*EM CAMPO.*COLEÇÃO.*DIÁRIO/, {
    timeout: 800,
  });
  const person = await page.evaluate(() => window.probe.state().pool[0]);
  await page.locator('[data-info]').first().click();
  const sheet = page.getByRole('group', { name: 'Ficha individual' });
  const description = await sheet.getAttribute('aria-description');
  expect(description).toContain(person.n);
  expect(description).toContain(person.d);
  await page.clock.runFor(80);
  await page.screenshot({ path: info.outputPath('ficha.png') });
  await page.getByRole('button', { name: 'Fechar ficha' }).press('Enter');
  await expect(sheet).toBeHidden();
  await expect(page.locator('[data-info]').first()).toBeFocused();
  expect(await page.evaluate(() => window.probe.choice().chosen)).toEqual([]);
});

for (const game of ['expedition', 'factory'] as const) {
  test(game + ' preserva a partida ao perder e recuperar o contexto WebGL', async ({ page }) => {
    await fixture(page, game, false);
    if (game === 'expedition') {
      await click(page, '[data-act=start]');
      await click(page, '[data-act=begin]');
    } else {
      await click(page, '[data-act=market]');
      await page.keyboard.press('2');
    }
    const snapshot = () =>
      page.evaluate(() => {
        const state = window.probe.state();
        return {
          time: state.timeLeft ?? state.t,
          selection: state.lines?.[0].queue ?? window.probe.choice().chosen,
        };
      });
    await page.clock.runFor(320);
    const before = await snapshot();
    const extension = await page.evaluateHandle(() => {
      const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas')!;
      const loss = canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!;
      loss.loseContext();
      return loss;
    });
    const dialog = page.locator('dialog');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('1');
    await page.keyboard.press('Escape');
    await page.clock.runFor(2000);
    await expect(dialog).toBeVisible({ timeout: 700 });
    expect(await snapshot()).toEqual(before);
    const canvas = page.locator('#game-canvas');
    // Read the drawing buffer in the first rendered frame, before WebGL clears it.
    await canvas.evaluate((el) => {
      const sample = document.createElement('canvas');
      sample.width = sample.height = 32;
      const ctx = sample.getContext('2d')!;
      const observer = new MutationObserver(() => {
        observer.disconnect();
        ctx.drawImage(el as HTMLCanvasElement, 0, 0, 32, 32);
        const pixels = ctx.getImageData(0, 0, 32, 32);
        el.setAttribute('data-recovered-colors', String(new Set(new Uint32Array(pixels.data.buffer)).size));
      });
      observer.observe(el, { attributes: true, attributeFilter: ['data-frames'] });
    });
    await extension.evaluate((loss) => loss.restoreContext());
    await expect(dialog).toHaveCount(0);
    await page.clock.runFor(120);
    const after = await snapshot();
    expect(after.selection).toEqual(before.selection);
    const elapsed = Math.abs(after.time - before.time);
    expect(elapsed).toBeGreaterThan(0);
    expect(elapsed).toBeLessThan(0.14);
    expect(Number(await canvas.getAttribute('data-recovered-colors'))).toBeGreaterThan(10);
    await extension.dispose();
  });
}

test('avisos temporários expiram no HUD com movimento reduzido e a pausa continua legível', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 740 });
  await fixture(page, 'expedition', false);
  await click(page, '[data-act=start]');
  await click(page, '[data-act=begin]');
  await page.keyboard.press('p');
  await page.clock.runFor(100);
  const log = page.getByRole('log', { name: 'Avisos da expedição' });
  await expect(log).toContainText('Expedição iniciada', { timeout: 800 });
  await expect(log).toBeInViewport({ ratio: 1 });
  const status = page.locator('#notice');
  await expect(status).toContainText('Pausado');
  expect(await status.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.clock.fastForward(6600);
  await expect(log).toBeEmpty();
  await expect(status).toBeInViewport({ ratio: 1 });
});

test('a prateleira compartilha as geometrias das garrafas depois de duas transferências', async ({
  page,
}, info) => {
  await fixture(page, 'factory', false, '?profile');
  await click(page, '[data-act=market]');
  for (const key of ['2', '3', 'Space', 'Tab', '1', '4', 'Space']) await page.keyboard.press(key);
  await page.evaluate(() => {
    for (let i = 0; i < 115; i++) window.probe.tick(0.1);
  });
  await page.clock.runFor(240);
  await page.screenshot({ path: info.outputPath('lotes-prontos.png') });
  for (let i = 0; i < 2; i++) {
    await page.keyboard.press('g');
    await page.clock.runFor(700);
  }
  await page.clock.runFor(650);
  const batches = await page.evaluate(() => window.probe.state().shelf.filter(Boolean));
  expect(batches).toHaveLength(2);
  await page.screenshot({ path: info.outputPath('garrafas.png') });
  const calls = Number(await page.locator('#game-canvas').getAttribute('data-draw-calls'));
  expect(calls).toBeGreaterThan(0);
  expect(calls).toBeLessThanOrEqual(8);
});

test('voo de duas equipes conserva os dados de missão nas duas vistas', async ({ page }, info) => {
  await fixture(page, 'expedition', false, '?profile');
  await click(page, '[data-act=startTut]');
  for (let i = 0; i < 10; i++) {
    if ((await page.evaluate(() => window.probe.tutorial())) === 6) break;
    await page.locator('.tut-target').first().click();
  }
  await page.evaluate(() => {
    for (let i = 0; i < 24; i++) window.probe.tick(0.2);
  });
  await page.clock.runFor(64);
  const active = await page.evaluate(() => window.probe.state().jobs);
  expect(active.filter((job: { f: number }) => job.f === 0)).toHaveLength(2);
  const travel = page.locator('#side [role="progressbar"]');
  expect(await travel.count()).toBe(2);
  expect(await travel.first().getAttribute('aria-valuetext')).toContain('restantes');
  for (const view of ['iso', 'front']) {
    await expect(page.locator('#map')).toHaveAttribute('data-view', view);
    await page.screenshot({ path: info.outputPath('voo-' + view + '.png') });
    const calls = Number(await page.locator('#game-canvas').getAttribute('data-draw-calls'));
    expect(calls).toBeGreaterThan(4);
    expect(calls).toBeLessThanOrEqual(7);
    await page.locator('#camera-toggle').click();
    await page.clock.runFor(480);
    expect(await page.evaluate(() => window.probe.state().jobs)).toEqual(active);
  }
});

for (const game of ['factory', 'expedition'] as const) {
  test(game + ' sincroniza o HUD no primeiro quadro mesmo se o evento resize atrasar', async ({ page }) => {
    await page.addInitScript(() =>
      window.addEventListener('resize', (event) => event.stopImmediatePropagation(), true),
    );
    await fixture(page, game, false);
    for (const action of game === 'factory' ? ['market'] : ['start', 'begin'])
      await click(page, '[data-act=' + action + ']');
    await page.clock.runFor(80);
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.clock.runFor(17);
      const geometry = await page.locator('header').evaluate((h) => ({
        fits: Array.from(h.querySelectorAll('button')).every(
          (b) => b.getBoundingClientRect().right <= innerWidth + 0.1,
        ),
        rows: new Set(
          Array.from(h.querySelectorAll('[role=timer],button')).map((el) => el.getBoundingClientRect().top),
        ).size,
      }));
      expect(geometry.fits).toBe(true);
      if (width === 390) expect(geometry.rows).toBeGreaterThan(1);
      else expect(geometry.rows).toBe(1);
    }
  });
}

test('o aviso de pausa se ajusta no mesmo quadro mesmo com o observador de tamanho atrasado', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.ResizeObserver = class extends ResizeObserver {
      override observe() {}
    };
  });
  await fixture(page, 'expedition', false);
  for (const act of ['start', 'begin']) await click(page, '[data-act=' + act + ']');
  await page.keyboard.press('p');
  await page.clock.runFor(100);
  const height = () => page.locator('#notice').evaluate((el) => el.clientHeight);
  const full = await height();
  expect(full).toBeGreaterThan(0);
  await page.setViewportSize({ width: 320, height: 740 });
  await page.clock.runFor(17);
  expect(await height()).toBeGreaterThan(full);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.clock.runFor(17);
  expect(await height()).toBe(full);
});

test('o primeiro envio usa programas WebGL preparados antes de escolher a equipe', async ({ page }) => {
  await fixture(page, 'expedition', false, '?seed=1729&profile');
  for (const act of ['start', 'begin']) await click(page, '[data-act=' + act + ']');
  await page.clock.runFor(250);
  await page.evaluate(() => {
    const proto = WebGL2RenderingContext.prototype;
    const link = proto.linkProgram;
    const info = proto.getProgramInfoLog;
    window.probe.lookups = 0;
    proto.getProgramInfoLog = function (program) {
      window.probe.lookups++;
      return info.call(this, program);
    };
    window.probe.links = 0;
    proto.linkProgram = function (program) {
      window.probe.links++;
      link.call(this, program);
    };
  });
  for (const key of ['e', '1', '2']) await page.keyboard.press(key);
  await click(page, '[data-act=send]');
  await page.clock.runFor(80);
  await expect(page.locator('[data-mission]').first()).toBeAttached();
  expect(await page.evaluate(() => window.probe.links)).toBe(0);
  expect(await page.evaluate(() => window.probe.lookups)).toBe(0);
});

test('Expedition não repinta o HUD duas vezes por atualização com ficha e legenda fechadas', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await fixture(page, 'expedition', false, '?seed=1729&profile');
  for (const act of ['start', 'begin']) await click(page, '[data-act=' + act + ']');
  await page.clock.runFor(500);
  const paints = async () => Number(await page.locator('#game-canvas').getAttribute('data-hud-paints'));
  const before = await paints();
  await page.clock.runFor(1024);
  const count = (await paints()) - before;
  expect(count).toBeGreaterThanOrEqual(4);
  expect(count).toBeLessThanOrEqual(5);
});

for (const [width, height] of [
  [844, 390],
  [667, 375],
  [568, 320],
]) {
  test(
    'Expedition em paisagem preserva a escala, as instruções e os alvos do prólogo em ' + width,
    async ({ browser }, info) => {
      const page = await browser.newPage({ viewport: { width, height }, hasTouch: true });
      await fixture(page, 'expedition', false);
      await page.locator('[data-act=startTut]').tap();
      const coach = page.locator('#coach');
      for (let i = 0; i < 10; i++) {
        await page.clock.runFor(48);
        const step = await page.evaluate(() => window.probe.tutorial());
        if (step === 6) break;
        if (i === 0 || i === 4)
          await page.screenshot({ path: info.outputPath('paisagem-' + width + '-' + i + '.png') });
        await expect(coach).toBeInViewport({ ratio: 0.98, timeout: 600 });
        await expect(coach.getByRole('button', { name: 'Pular prólogo' })).toBeInViewport({
          ratio: 0.98,
          timeout: 600,
        });
        const target = page.locator('.tut-target').first();
        await expect(target).toBeInViewport({ ratio: 0.91, timeout: 800 });
        expect(
          await target.evaluate((el) => {
            const b = el.getBoundingClientRect();
            return el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
          }),
          'alvo coberto na etapa ' + step,
        ).toBe(true);
        if (i === 0) {
          const separation = await page.locator('#world [data-node]').evaluateAll((nodes) => {
            const [a, b] = nodes.map((n) => n.getBoundingClientRect());
            return Math.hypot(b.x - a.x, b.y - a.y);
          });
          expect(separation).toBeGreaterThan(43);
        }
        await target.tap({ timeout: 1600 });
      }
      expect(await page.evaluate(() => window.probe.tutorial())).toBe(6);
      await page.evaluate(() => {
        for (let i = 0; i < 170; i++) window.probe.tick(0.2);
      });
      for (let i = 0; i < 3 && (await page.evaluate(() => window.probe.tutorial())) === 7; i++) {
        await page.clock.runFor(48);
        const target = page.locator('.tut-target').first();
        await expect(target).toBeInViewport({ ratio: 0.95, timeout: 900 });
        await target.tap({ timeout: 1600 });
      }
      expect(await page.evaluate(() => window.probe.tutorial())).toBe(8);
      await page.clock.runFor(48);
      await page.screenshot({ path: info.outputPath('campanha-' + width + '.png') });
      const next = page.getByRole('button', { name: 'Iniciar campanha →' });
      await expect(next).toBeInViewport({ ratio: 1, timeout: 900 });
      await next.tap();
      await expect(page.locator('[data-act=begin]')).toBeVisible();
      await page.close();
    },
  );
}

test('arrastar com o mouse desloca o atlas nos dois eixos sem selecionar missão', async ({ page }) => {
  await page.setViewportSize({ width: 720, height: 400 });
  await fixture(page, 'expedition', false, '?seed=1729');
  for (const act of ['start', 'begin']) await click(page, '[data-act=' + act + ']');
  await page.clock.runFor(430);
  const map = page.locator('#map');
  await map.evaluate((el) => el.scrollTo(0, 0));
  await page.clock.runFor(48);
  const r = (await map.boundingBox())!;
  await page.mouse.move(r.x + r.width / 2, r.y + r.height * 0.8);
  await page.mouse.down();
  await page.mouse.move(r.x + r.width / 2 - 62, r.y + r.height * 0.8 - 76, { steps: 4 });
  await page.mouse.up();
  await page.clock.runFor(48);
  expect(await map.evaluate((el) => [el.scrollLeft, el.scrollTop])).toEqual([62, 76]);
  expect(await page.evaluate(() => window.probe.choice().mission)).toBeNull();
});

for (const [width, height] of [
  [320, 568],
  [390, 740],
  [768, 850],
  [844, 390],
]) {
  test(
    'a ficha fica acima da missão e volta ao recurso selecionado em ' + width,
    async ({ browser }, info) => {
      const page = await browser.newPage({ hasTouch: true, viewport: { width, height } });
      await fixture(page, 'expedition', false);
      await page.locator('[data-act=startTut]').tap();
      for (let i = 0; i < 3; i++) {
        await page.clock.runFor(48);
        await page.locator('.tut-target').first().tap({ timeout: 1500 });
      }
      await page.clock.runFor(48);
      const original = await page.evaluate(() => window.probe.choice().chosen);
      expect(original).toHaveLength(1);
      const id = original[0];
      const source = page.locator('[data-info="' + id + '"]');
      const sheet = page.locator('#profile');
      const close = page.getByRole('button', { name: 'Fechar ficha' });
      const infoRect = await source.boundingBox();
      expect(Math.min(infoRect!.width, infoRect!.height)).toBeGreaterThanOrEqual(40);
      // The lower edge is part of the information target, not a team toggle.
      await source.tap({ position: { x: 12, y: 36 } });
      await page.clock.runFor(48);
      await page.screenshot({ path: info.outputPath('ficha-' + width + '.png') });
      expect(
        await sheet.evaluate((el) => {
          const r = el.getBoundingClientRect();
          return [0.2, 0.5, 0.8].every((y) =>
            el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height * y)),
          );
        }),
      ).toBe(true);
      await expect(close).toBeInViewport({ ratio: 1, timeout: 800 });
      await expect(close).toBeFocused({ timeout: 800 });
      const closeRect = await close.boundingBox();
      expect(Math.min(closeRect!.width, closeRect!.height)).toBeGreaterThanOrEqual(40);
      await close.tap({ timeout: 1400 });
      await expect(source).toBeFocused();
      await source.press('Enter');
      await expect(close).toBeFocused({ timeout: 800 });
      await page.keyboard.press('Escape');
      await expect(sheet).toBeHidden({ timeout: 800 });
      await expect(source).toBeFocused();
      expect(await page.evaluate(() => window.probe.choice().chosen)).toEqual(original);
      const lesson = page.locator('#lesson');
      await expect(lesson).toHaveAttribute('aria-label', /Faltam as inscrições antigas/, { timeout: 700 });
      expect(
        await lesson.evaluate((el) => {
          const b = el.getBoundingClientRect();
          return el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + 70));
        }),
      ).toBe(true);
      await page.close();
    },
  );
}

test('a missão selecionada fica visível ao alternar o painel, a câmera e a orientação', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 720, height: 400 });
  await fixture(page, 'expedition', false, '?seed=1729');
  for (const action of ['start', 'begin']) await click(page, '[data-act=' + action + ']');
  await page.clock.runFor(96);
  const map = page.locator('#map');
  const chosen = page.locator('#map .mapnode.sel');
  const check = async () => {
    await page.clock.runFor(64);
    await expect(chosen).toBeInViewport({ ratio: 0.99, timeout: 700 });
    expect(
      await chosen.evaluate((el) => {
        const b = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
      }),
    ).toBe(true);
  };
  for (const [width, height] of [
    [720, 400],
    [390, 800],
    [768, 860],
    [320, 568],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    for (const key of ['e', 'e', 'q']) {
      await page.keyboard.press(key);
      await check();
    }
    const id = await chosen.getAttribute('data-node');
    await page.locator('#camera-toggle').click();
    await check();
    await expect(chosen).toHaveAttribute('data-node', id!);
    await page.screenshot({ path: info.outputPath('missao-' + width + '.png') });
    await map.evaluate((el) => el.scrollTo(0, 0));
    await page.clock.runFor(540);
    expect(await map.evaluate((el) => [el.scrollLeft, el.scrollTop])).toEqual([0, 0]);
  }
});

test('a missão ativa mantém as ações acessíveis durante leitura e despacho por toque', async ({
  browser,
}, info) => {
  const page = await browser.newPage({ viewport: { width: 320, height: 568 }, hasTouch: true });
  await fixture(page, 'expedition', false, '?seed=1729');
  for (const act of ['start', 'begin']) await page.locator('[data-act=' + act + ']').tap();
  await page.keyboard.press('e');
  await page.clock.runFor(64);
  const chosen = await page.evaluate(() => window.probe.choice().mission);
  const side = page.locator('#side');
  const send = side.locator('[data-act=send]');
  const visible = async () => {
    await page.clock.runFor(64);
    await expect(send).toBeInViewport({ ratio: 1, timeout: 900 });
    expect(
      await send.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return el === document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      }),
    ).toBe(true);
  };
  await visible();
  await expect(send).toBeDisabled();
  await page.locator('[data-unit]').first().tap();
  await expect(send).toBeEnabled();
  const desc = await page.evaluate(
    () => window.probe.state().missions.find((m: any) => m.id === window.probe.choice().mission).desc,
  );
  expect(await page.locator('#mission-panel').getAttribute('aria-description')).toContain(desc);
  for (const offset of [0, 80, 2000]) {
    await side.evaluate((el, y) => (el.scrollTop = y), offset);
    await visible();
    if (offset !== 80) await page.screenshot({ path: info.outputPath('despacho-' + offset + '.png') });
  }
  await page.setViewportSize({ width: 844, height: 390 });
  await visible();
  await send.tap();
  await page.clock.runFor(64);
  expect(
    await page.evaluate(
      (mission) => window.probe.state().jobs.filter((j: any) => j.m === mission && j.f === 0).length,
      chosen,
    ),
  ).toBe(1);
  await expect(send).toBeHidden();
  await page.close();
});

test('órbita mantém a partida pausada, admite reversão e respeita movimento reduzido', async ({
  page,
}, info) => {
  await fixture(page, 'expedition', false, '?seed=1729&profile');
  await click(page, '[data-act=start]');
  await click(page, '[data-act=begin]');
  await page.clock.runFor(64);
  await page.keyboard.press('p');
  // Let the opening notice finish before measuring camera-only frames.
  await page.clock.runFor(400);
  const game = () => page.evaluate(() => window.probe.state());
  const before = await game();
  const x = () =>
    page.locator('#world [data-node="0"]').evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.x + r.width / 2 - el.parentElement!.getBoundingClientRect().x;
    });
  const toggle = () => click(page, '#camera-toggle');
  const counts = () =>
    page.locator('#game-canvas').evaluate((el: HTMLElement) => ({
      hud: Number(el.dataset.hudPaints),
      labels: Number(el.dataset.labelPaints),
      textures: Number(el.dataset.textures),
      geometries: Number(el.dataset.geometries),
      frames: Number(el.dataset.frames),
    }));
  const iso = await x();
  const initial = await counts();
  await toggle();
  await page.clock.runFor(192);
  const mid = await x();
  const moving = await counts();
  expect(moving.hud - initial.hud).toBeLessThanOrEqual(2);
  expect(moving.labels - initial.labels).toBeGreaterThan(8);
  expect(moving.textures).toBe(initial.textures + 1);
  expect(moving.geometries).toBe(initial.geometries + 1);
  expect(moving.frames - initial.frames).toBe(moving.labels - initial.labels);
  expect(Math.abs(mid - iso)).toBeGreaterThan(8);
  await page.screenshot({ path: info.outputPath('orbita.png') });
  await toggle();
  await page.clock.runFor(16);
  expect(Math.abs((await x()) - mid)).toBeLessThan(6);
  await page.clock.runFor(448);
  expect(await x()).toBeCloseTo(iso, 1);
  await toggle();
  await page.clock.runFor(480);
  const front = await x();
  const settled = await counts();
  expect(settled.textures).toBe(initial.textures);
  expect(settled.geometries).toBe(initial.geometries);
  expect(Math.abs(mid - front)).toBeGreaterThan(8);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await toggle();
  await page.clock.runFor(32);
  expect(await x()).toBeCloseTo(iso, 1);
  expect(await game()).toEqual(before);
  expect((await counts()).labels).toBe(settled.labels);
  await page.clock.runFor(128);
  const rest = await counts();
  await page.clock.runFor(400);
  expect(await counts()).toEqual(rest);
});
test('a produção anima entre ticks sem repintar o HUD e respeita pausa e movimento reduzido', async ({
  page,
}) => {
  await fixture(page, 'factory', false, '?profile');
  await click(page, '[data-act=market]');
  for (const key of ['2', '3', 'Space']) await page.keyboard.press(key);
  await page.clock.runFor(2250);
  const counts = () =>
    page
      .locator('#game-canvas')
      .evaluate((el) => [Number(el.getAttribute('data-frames')), Number(el.getAttribute('data-hud-paints'))]);
  const sample = async () => {
    const [f, h] = await counts();
    await page.clock.runFor(640);
    const [ff, hh] = await counts();
    return { frames: ff - f, hud: hh - h };
  };
  const active = await sample();
  expect(active.frames - active.hud).toBeGreaterThan(12);
  // Still inside the screen, but fully hidden by the top edge of the bench.
  await page.setViewportSize({ width: 1150, height: 450 });
  await page.clock.runFor(64);
  const clip = await page.evaluate(() => {
    const bench = document.getElementById('bench-body')!;
    const tube = document.querySelector('#lines-grid [role="progressbar"]')!;
    const top = bench.getBoundingClientRect().top;
    bench.scrollTop += tube.getBoundingClientRect().bottom - top + 6;
    return { bottom: tube.getBoundingClientRect().bottom, top };
  });
  expect(clip.bottom).toBeGreaterThan(0);
  expect(clip.bottom).toBeLessThan(clip.top);
  await page.clock.runFor(96);
  const hidden = await sample();
  expect(hidden.hud).toBeGreaterThan(0);
  expect(hidden.frames - hidden.hud).toBeLessThan(3);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.clock.runFor(96);
  const shown = await sample();
  expect(shown.frames - shown.hud).toBeGreaterThan(12);
  await page.keyboard.press('p');
  await page.clock.runFor(600);
  expect((await sample()).frames).toBe(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.keyboard.press('p');
  await page.clock.runFor(600);
  const reduced = await sample();
  expect(reduced.hud).toBeGreaterThan(0);
  expect(reduced.frames - reduced.hud).toBeLessThan(3);
});

test('as duas vistas da linha informam o nível na produção e durante a purga', async ({ page }, info) => {
  await fixture(page, 'factory', false, '?seed=1729');
  await click(page, '[data-act=market]');
  for (const key of ['2', '3', 'Space']) await page.keyboard.press(key);
  const step = async (n: number) => {
    await page.evaluate((n) => {
      for (let i = 0; i < n; i++) window.probe.tick(0.1);
    }, n);
    await page.clock.runFor(32);
  };
  const line = () => page.evaluate(() => window.probe.state().lines[0]);
  await step(35);
  const level = page.getByRole('progressbar', { name: /Linha A/i });
  expect(await level.count()).toBe(1);
  const running = await line();
  const percent = Math.round((100 * running.prog) / running.dur);
  await expect(level).toHaveAttribute('aria-valuenow', String(percent));
  await page.screenshot({ path: info.outputPath('nivel-tubo.png') });
  await page.setViewportSize({ width: 390, height: 800 });
  await page.keyboard.press('Tab');
  await page.clock.runFor(32);
  await expect(level).toHaveAttribute('aria-valuenow', String(percent));
  await page.locator('#line-0').click();
  expect(await page.evaluate(() => window.probe.state().activeLine)).toBe(0);
  await step(85);
  expect((await line()).status).toBe('ready');
  await page.keyboard.press('g');
  await step(2);
  const draining = await line();
  expect(draining.status).toBe('draining');
  await expect(level).toHaveAttribute(
    'aria-valuenow',
    String(Math.round((100 * draining.drainLeft) / draining.drainMax)),
  );
  await expect(level).toHaveAttribute('aria-valuetext', /Drenando/);
  await step(55);
  await expect(level).toHaveCount(0);
});

test('os comandos da bancada separam esvaziar, guardar e descartar por toque', async ({ browser }, info) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 360, height: 780 } });
  await fixture(page, 'factory', false, '?seed=1729');
  await click(page, '[data-act=market]');
  const state = () => page.evaluate(() => window.probe.state());
  const tap = async (name: RegExp) => {
    const target = page.getByRole('button', { name });
    await target.scrollIntoViewIfNeeded();
    await page.clock.runFor(64);
    await expect(target).toBeEnabled();
    const box = await target.boundingBox();
    expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(40);
    await target.tap({ position: { x: 8, y: 36 } });
    await page.clock.runFor(48);
  };
  const fire = async () => {
    for (const key of ['2', '3', 'Space']) await page.keyboard.press(key);
    await page.evaluate(() => {
      for (let i = 0; i < 98; i++) window.probe.tick(0.1);
    });
    await page.clock.runFor(64);
    expect((await state()).lines[0].status).toBe('ready');
  };
  await page.keyboard.press('2');
  await tap(/Esvaziar Linha A/i);
  expect((await state()).lines[0].queue).toHaveLength(0);
  await fire();
  const batch = (await state()).lines[0].readyBatch;
  await page.screenshot({ path: info.outputPath('bancada-acoes.png') });
  await tap(/^Guardar/);
  expect((await state()).shelf[0].id).toBe(batch.id);
  await page.evaluate(() => {
    for (let i = 0; i < 75; i++) window.probe.tick(0.1);
  });
  await fire();
  await tap(/^Descartar .*Linha A/i);
  expect((await state()).lines[0].status).toBe('draining');
  expect((await state()).shelf[0].id).toBe(batch.id);
  await tap(/Descartar .* do suporte 1/);
  expect((await state()).shelf[0]).toBeNull();
  await page.close();
});

for (const game of ['expedition', 'factory'] as const) {
  test(game + ' anima avisos temporários sem repintar o HUD a cada quadro', async ({ page }, info) => {
    await fixture(page, game, false, '?seed=1729&profile');
    for (const act of game === 'expedition' ? ['start', 'begin'] : ['market'])
      await click(page, '[data-act=' + act + ']');
    await page.clock.runFor(560);
    const counts = () =>
      page.locator('#game-canvas').evaluate((el: HTMLElement) => ({
        frames: Number(el.dataset.frames),
        hud: Number(el.dataset.hudPaints),
        textures: Number(el.dataset.textures),
        animations: Number(el.dataset.animationPaints),
      }));
    const start = await counts();
    await page.evaluate(() => window.probe.notify());
    await page.clock.runFor(144);
    const moving = await counts();
    expect(moving.frames - start.frames).toBeGreaterThanOrEqual(8);
    expect(moving.hud - start.hud).toBeLessThanOrEqual(4);
    expect(moving.textures).toEqual(start.textures + 1);
    expect(moving.animations - start.animations).toEqual(moving.frames - start.frames);
    await page.screenshot({ path: info.outputPath('avisos-' + game + '.png') });
    await page.evaluate(() => window.probe.notify());
    await page.setViewportSize({ width: 390, height: 740 });
    await page.clock.runFor(260);
    expect((await counts()).textures).toEqual(start.textures);
    const log = page.getByRole('log');
    await expect(log).toContainText('Atualização da equipe');
    await page.clock.runFor(1100);
    await expect(log).not.toContainText('Atualização da equipe');
    if (game === 'expedition') {
      await page.evaluate(() => window.probe.notify());
      await page.clock.runFor(48);
      await click(page, '[data-info]');
      await page.clock.runFor(32);
      const blocked = await counts();
      await page.clock.runFor(64);
      expect((await counts()).animations).toBe(blocked.animations);
      await expect(page.locator('#profile')).toBeVisible();
    }
  });
}
