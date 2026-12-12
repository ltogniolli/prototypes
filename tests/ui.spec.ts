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
  const choice = page.getByRole('button', { name: /Turquesa/ });
  await choice.click();
  await expect(choice).toHaveAttribute('aria-pressed', 'true');
  await close.click();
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

test('atalhos por toque mantêm o relógio e os dois lotes acessíveis no celular', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 800 }, hasTouch: true });
  await page.goto('/fabrica-de-tonicos.html');
  await page.locator('[data-act=market]').tap();
  const nav = page.getByRole('navigation', { name: 'Oficina' });
  await expect(nav).toBeVisible({ timeout: 3000 });
  await nav.getByRole('button', { name: 'Produção' }).tap();
  await expect(page.locator('#line-0')).toBeInViewport();
  await page.locator('#mod-serpentina').tap();
  await page.locator('#mod-injetor').tap();
  await page.locator('#fire-0').tap();
  await page.locator('#line-1').tap();
  await expect(page.locator('#line-1')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#line-0')).toBeInViewport();
  await nav.getByRole('button', { name: 'Prateleira' }).tap();
  await expect(page.locator('#shelf-list')).toBeInViewport();
  await expect(nav.getByRole('button', { name: /Pausar/ })).toBeInViewport();
  await nav.getByRole('button', { name: /Pausar/ }).tap();
  await expect(page.getByRole('dialog', { name: 'Pausado' })).toBeVisible();
  await page.close();
});

test('a barra de prazo preenche a fração certa dentro de um DOMRect', async ({ page }) => {
  await page.goto('/');
  const pixels = await page.evaluate(async () => {
    const path = '/src/engine/widgets.ts';
    const { paintWidget } = await import(path);
    const ctx = document.createElement('canvas').getContext('2d')!;
    paintWidget(ctx, { kind: 'progress', fraction: 0.5, color: '#ff0000' }, new DOMRect(20, 30, 100, 8));
    return [8, 40, 69, 71, 115, 129].map((x) => [...ctx.getImageData(x, 34, 1, 1).data]);
  });
  const blank = [0, 0, 0, 0],
    fill = [255, 0, 0, 255],
    track = [25, 44, 50, 255];
  expect(pixels).toEqual([blank, fill, fill, track, track, blank]);
});

test('aberturas exibem uma cena 3D e preservam os controles ao rolar', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 720 });
  for (const game of ['expedition', 'fabrica-de-tonicos']) {
    await page.goto('/' + game + '.html?profile');
    const intro = page.getByRole('dialog');
    await expect(intro).toBeVisible();
    await expect
      .poll(async () => Number(await page.locator('#game-canvas').getAttribute('data-draw-calls')), {
        timeout: 1800,
      })
      .toBeGreaterThan(2);
    await page.waitForTimeout(450);
    await page.screenshot({ path: info.outputPath(game + '-menu.png') });
    const start = intro.locator('button').last();
    await start.scrollIntoViewIfNeeded();
    await expect(start).toBeInViewport();
    await start.click();
    if (game === 'expedition') await page.locator('[data-act=begin]').click();
    await expect(intro).toHaveCount(0);
  }
});

test('o teclado seleciona módulos e a leitura de pedidos inclui requisitos e prazo', async ({ page }) => {
  await page.goto('/fabrica-de-tonicos.html?seed=1729');
  await page.locator('[data-act=market]').click();
  const cold = page.locator('#mod-serpentina');
  await cold.focus();
  await page.keyboard.press('Space');
  await expect(cold).toBeDisabled({ timeout: 1300 });
  await expect(page.getByRole('group', { name: 'Pedidos em aberto' })).toHaveAccessibleDescription(/₡.*s/, {
    timeout: 6000,
  });
  await page.goto('/expedition.html?seed=1729');
  await expect(page.locator('#seed')).toHaveValue('1729');
  await page.locator('[data-act=start]').click();
  await page.locator('[data-act=begin]').click();
  await page.locator('#map [aria-label*="prestígio"]').first().click();
  await expect(page.getByRole('group', { name: 'Missão e equipe' })).toHaveAccessibleDescription(
    /prestígio.*OBSTÁCULOS.*EQUIPE/,
  );
});

test('manômetros indicam metas, faixa e valor da linha selecionada em duas larguras', async ({ page }) => {
  await page.goto('/fabrica-de-tonicos.html');
  await page.getByRole('button', { name: 'Abrir a Oficina (Tutorial)' }).click();
  await page.locator('#tut-next-btn').click();
  const temp = page.getByRole('meter', { name: 'Temperatura' });
  await expect(temp).toHaveAttribute('aria-description', /≤.*Gelado/, { timeout: 800 });
  await page.locator('#mod-serpentina').click();
  await expect(temp).toHaveAttribute('aria-valuetext', /Gelado/);
  await expect(temp).toHaveAttribute('aria-description', /✓/);
  await expect(page.getByRole('meter')).toHaveCount(4);
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await expect
      .poll(() =>
        page
          .getByRole('meter')
          .evaluateAll((els) => new Set(els.map((el) => el.getBoundingClientRect().top)).size),
      )
      .toBe(width === 390 ? 2 : 1);
    await expect(page.locator('.gauge-card,.g-target')).toHaveCount(0);
  }
});

test('rolar a oficina move os modelos sem remontar o conteúdo dos painéis', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/fabrica-de-tonicos.html?profile');
  await page.getByRole('button', { name: 'Abrir a Oficina (Tutorial)' }).click();
  await page.locator('#tut-next-btn').click();
  const count = await page.evaluate(async () => {
    const path = '/src/engine/board.ts';
    const { Board } = await import(path);
    const frame = () => new Promise(requestAnimationFrame);
    await frame();
    await frame();
    const begin = Board.prototype.begin;
    let layouts = 0;
    Board.prototype.begin = function () {
      if (this.host.id === 'mods-grid') layouts++;
      return begin.call(this);
    };
    try {
      const before = document.getElementById('mods-grid')!.getBoundingClientRect().y;
      const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas')!;
      const frames = Number(canvas.dataset.frames);
      window.scrollBy(0, 50);
      await frame();
      await frame();
      const after = document.getElementById('mods-grid')!.getBoundingClientRect().y;
      return { moved: before > after, painted: Number(canvas.dataset.frames) > frames, layouts };
    } finally {
      Board.prototype.begin = begin;
    }
  });
  expect(count).toEqual({ moved: true, painted: true, layouts: 0 });
});

for (const game of ['expedition', 'fabrica-de-tonicos']) {
  test(game + ' mantém relógio e ações da barra visíveis de 320 a 1440 px', async ({ page }) => {
    await page.goto('/' + game + '.html?seed=1729');
    const exp = game === 'expedition';
    for (const action of exp ? ['start', 'begin'] : ['market'])
      await page.locator('[data-act=' + action + ']').click();
    const header = page.getByRole('banner');
    const timer = header.getByRole('timer');
    await expect(timer).toHaveAccessibleName(/Tempo da operação|Relógio do turno/, { timeout: 1200 });
    await expect(timer).toHaveText(/^\d+:\d\d$/);
    const sound = header.locator(exp ? '[data-act=sound]' : '#btn-audio');
    await sound.focus();
    for (const width of [320, 390, 720, 900, 1099, 1100, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await expect
        .poll(
          () =>
            header.evaluate((h) => {
              const buttons = Array.from(h.querySelectorAll('button'));
              const bounds = h.getBoundingClientRect();
              return (
                buttons.length >= 5 &&
                buttons.every((btn) => {
                  const b = btn.getBoundingClientRect();
                  return (
                    b.left >= 0 &&
                    b.right <= innerWidth + 0.1 &&
                    b.top >= 0 &&
                    b.bottom <= bounds.bottom + 0.1 &&
                    b.width >= 32 &&
                    b.height >= 36 &&
                    btn.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2))
                  );
                })
              );
            }),
          { message: game + ' em ' + width, timeout: 1800 },
        )
        .toBe(true);
      await expect(sound).toBeFocused();
    }
    await sound.press('Enter');
    await expect(sound).toHaveAttribute('aria-pressed', 'false');
    await expect(header).toHaveAttribute('data-board', '');
  });
}

test('a legenda no atlas mantém o foco e pode ser consultada por toque em tela estreita', async ({
  browser,
}) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 360, height: 720 } });
  await page.goto('/expedition.html?seed=1729');
  for (const action of ['start', 'begin']) await page.locator('[data-act=' + action + ']').tap();
  const button = page.getByRole('button', { name: 'Legenda', exact: true });
  await button.tap();
  const legend = page.getByRole('group', { name: 'Legenda do atlas' });
  await expect(legend).toHaveAttribute('aria-description', /prestígio.*Âmbar.*ampulheta/i, { timeout: 800 });
  await expect(legend).toBeInViewport();
  await button.press('Enter');
  await expect(legend).toBeHidden();
  await expect(button).toBeFocused();
  await page.close();
});

test('molduras do HUD respeitam recorte e ordem de desenho sem consultar estilos', async ({ page }) => {
  await page.goto('/');
  const pixels = await page.evaluate(async () => {
    const path = '/src/engine/hud.ts';
    const { bindFrame, Hud } = await import(path);
    const root = document.createElement('div');
    document.body.replaceChildren(root);
    root.style.cssText = 'position:fixed;inset:0';
    function box(parent: HTMLElement, x: number) {
      const child = document.createElement('div');
      parent.append(child);
      child.style.cssText =
        'position:absolute;top:0;left:' + x + 'px;width:60px;height:40px;background:magenta';
      return child;
    }
    bindFrame(root, { fill: '#010203' });
    const front = box(root, 0);
    bindFrame(front, { fill: '#ff0000', layer: 2, clip: true });
    bindFrame(box(front, 30), { fill: '#00ff00' });
    bindFrame(box(root, 20), { fill: '#0000ff', layer: 1 });
    const hud = new Hud();
    const read = window.getComputedStyle;
    try {
      window.getComputedStyle = () => {
        throw new Error('Leitura de CSS no HUD');
      };
      hud.paint(root, new Set(), 1);
    } finally {
      window.getComputedStyle = read;
    }
    return [10, 40, 70, 90].map((x) => [...hud.context.getImageData(x, 10, 1, 1).data]);
  });
  expect(pixels).toEqual([
    [255, 0, 0, 255],
    [0, 255, 0, 255],
    [0, 0, 255, 255],
    [1, 2, 3, 255],
  ]);
});

test('o alvo ancorado acompanha o recorte lateral e a profundidade da câmera', async ({ page }) => {
  await page.goto('/');
  const move = async (x: number, z: number) =>
    page.evaluate(
      async ([x, z]) => {
        const url = '/tests/widget-scene.ts';
        (await import(url)).moveCube(x, z);
        await new Promise(requestAnimationFrame);
      },
      [x, z],
    );
  await move(0, 0);
  const launch = page.getByRole('button', { name: 'Abrir' });
  await expect(launch).toBeVisible();
  await move(-1, 0);
  expect((await launch.boundingBox())?.width).toBeCloseTo(50);
  for (const [x, z] of [
    [-2, 0],
    [0, 3],
    [0, -120],
  ]) {
    await move(x, z);
    await expect(launch).toHaveCount(0, { timeout: 600 });
    await expect(page.getByRole('button', { name: 'Mover' })).toBeVisible();
  }
  await move(0, 0);
  await launch.press('Enter');
  await expect(page.getByRole('button', { name: 'Fechar' })).toBeFocused();
});

test('avisos acompanham mudanças internas de largura sem causar ciclos de ResizeObserver', async ({
  page,
}) => {
  await page.goto('/');
  const result = await page.evaluate(async () => {
    const errors: string[] = [];
    window.addEventListener('error', (e) => errors.push(e.message));
    const path = '/src/engine/notices.ts',
      timeline = '/src/engine/animation.ts';
    const { Notices } = await import(path);
    const { Timeline } = await import(timeline);
    const host = document.createElement('div');
    host.style.width = '480px';
    document.body.append(host);
    const messages = new Notices(host, new Timeline(), () => {});
    messages.status('Pausado · Monte a equipe e retome para despachar', '#ffaabb');
    const height = host.clientHeight;
    const frames = async () => {
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
    };
    await frames();
    host.style.width = '164px';
    await frames();
    const compact = host.clientHeight;
    messages.dispose();
    return { height, compact, errors };
  });
  expect(result.compact).toBeGreaterThan(result.height);
  expect(result.errors).toEqual([]);
});

for (const deviceScaleFactor of [1.5, 2]) {
  test(
    'as legendas de duas cenas respeitam a escala, o HUD e a retirada de uma cena em ' +
      deviceScaleFactor +
      '×',
    async ({ browser }) => {
      const page = await browser.newPage({ deviceScaleFactor, viewport: { width: 360, height: 320 } });
      await page.goto('/');
      const { before, cached, after, restored } = await page.evaluate(async () => {
        const path = '/tests/surface-scene.ts';
        return (await import(path)).sampleLabels();
      });
      expect(before.first).toEqual([255, 0, 0, 255]);
      expect(before.second).toEqual([0, 255, 0, 255]);
      expect(before.hud).toEqual([0, 0, 255, 255]);
      expect(cached).toEqual(before);
      expect(after.second).toEqual(before.second);
      expect(restored.first).toEqual(before.first);
      expect(restored.second).toEqual(before.second);
      await page.close();
    },
  );
}
