import { cameraOrder, frameStats, peakFrames } from './profile-stats.ts';
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const args = process.argv.slice(2);
const trace = args.includes('--trace');
const compare = args.includes('--compare-camera');
const active = compare || args.includes('--active');
const fixedCamera = args.includes('--fixed-camera');
if (compare && fixedCamera) throw new Error('Escolha --compare-camera ou --fixed-camera.');
if (fixedCamera && !active) throw new Error('Use --fixed-camera com --active.');
const ref = args.find((arg) => !arg.startsWith('--'));
const games = ['expedition', 'fabrica-de-tonicos'];
const only =
  args.find((arg) => arg.startsWith('--game='))?.slice(7) ??
  (fixedCamera || compare ? 'expedition' : undefined);
if ((fixedCamera || compare) && only !== 'expedition')
  throw new Error('A câmera alternável só existe no Expedition.');
if (only !== undefined && !games.includes(only)) throw new Error('Jogo desconhecido: ' + only);
const duration = 30000;
async function play(page, game, fixed) {
  const keys = async (...commands) => {
    for (const key of commands) await page.keyboard.press(key);
  };
  if (game === 'expedition') {
    await keys('e', '1', '2');
    await page.locator('[data-act=send]').click();
    await page.locator('[data-mission]').first().waitFor({ state: 'attached' });
    await page.locator('[data-act=speed]').click();
    await page.waitForTimeout(1900);
    if (!fixed) await page.locator('#camera-toggle').click();
    await page.waitForTimeout(3000);
    if (!fixed) await page.locator('#camera-toggle').click();
    await page.locator('[data-mission]').first().waitFor({ state: 'detached', timeout: 21000 });
  } else {
    await keys('2', '3', 'Space', 'Tab', '1', '4', 'Space');
    await page.waitForTimeout(14500);
    await keys('g', 'g');
    await page.locator('#slot-1:not(.empty)').waitFor({ state: 'attached', timeout: 4000 });
  }
}
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args: ['--enable-unsafe-swiftshader'],
});
try {
  for (const game of only ? [only] : games) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await page.addInitScript(() => {
      let seed = 123;
      Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    });
    await page.route('**/*', (r) => {
      const u = new URL(r.request().url());
      if (u.origin !== 'http://games.test') return r.abort();
      const path = u.pathname.slice(1);
      if (!/^(published\/)?[\w.-]+\.(js|html)$/.test(path)) return r.abort();
      const body = ref ? execFileSync('git', ['show', ref + ':' + path]) : readFileSync(path);
      return r.fulfill({
        body,
        contentType: path.endsWith('js') ? 'text/javascript' : 'text/html; charset=utf-8',
      });
    });
    page.setDefaultTimeout(5000);
    const groups = new Map();
    for (const fixed of cameraOrder(compare, fixedCamera)) {
      const name = fixed ? 'ativo com câmera fixa' : active ? 'ativo' : 'base';
      if (!groups.has(name)) groups.set(name, []);
      const runs = groups.get(name);
      await page.goto('http://games.test/' + game + '.html?profile');
      if (game === 'expedition') {
        await page.locator('#seed').evaluate((e) => (e.value = '1729'));
        await page.locator('[data-act=start]').click();
        await page.locator('[data-act=begin]').click();
      } else {
        await page.getByRole('button', { name: 'Pular para o Mercado', exact: true }).click();
        if (!active) for (const k of ['2', '3', 'Space']) await page.keyboard.press(k);
      }
      await page.evaluate(
        ({ duration, trace }) => {
          const d = document.querySelector('#game-canvas').dataset;
          const samples = [];
          const counters = () => [
            Number(d.frames),
            Number(d.hudPaints),
            Number(d.labelPaints ?? 0),
            Number(d.animationPaints ?? 0),
          ];
          const initial = counters();
          const details = [];
          const started = performance.now();
          let command = 'start',
            webgl = {};
          if (trace) {
            // Only the benchmark page is instrumented. Measure CPU time inside
            // WebGL calls, including possible waits for the graphics process.
            for (const name of [
              'getProgramParameter',
              'getShaderParameter',
              'getProgramInfoLog',
              'getShaderInfoLog',
              'getActiveUniform',
              'getActiveAttrib',
              'getUniformLocation',
              'getAttribLocation',
              'linkProgram',
              'compileShader',
              'texImage2D',
              'texSubImage2D',
              'texStorage2D',
              'bufferData',
              'bufferSubData',
              'drawElements',
              'drawElementsInstanced',
              'drawArrays',
              'drawArraysInstanced',
              'clear',
              'getError',
            ]) {
              const proto = WebGL2RenderingContext.prototype;
              const original = proto[name];
              proto[name] = function (...args) {
                const t = performance.now();
                const value = original.apply(this, args);
                const ms = performance.now() - t;
                if (ms > 0) {
                  const image = args.at(-1);
                  const key =
                    image instanceof HTMLCanvasElement ? name + '@' + image.width + 'x' + image.height : name;
                  webgl[key] = (webgl[key] ?? 0) + ms;
                }
                return value;
              };
            }
            window.addEventListener(
              'keydown',
              (e) => {
                command = e.code;
              },
              true,
            );
            window.addEventListener(
              'click',
              (e) => {
                const button = e.target.closest('button');
                command = button?.dataset.act || button?.id || 'click';
              },
              true,
            );
          }
          let maxCalls = 0;
          const observer = new MutationObserver(() => {
            samples.push([...counters(), Number(d.cpuMs)]);
            if (trace) {
              for (const key in webgl) webgl[key] = Math.round(webgl[key] * 100) / 100;
              details.push({ atMs: Math.round(performance.now() - started), command, webgl });
              webgl = {};
            }
            maxCalls = Math.max(maxCalls, Number(d.drawCalls));
          });
          observer.observe(document.querySelector('#game-canvas'), {
            attributes: true,
            attributeFilter: ['data-frames'],
          });
          window.profileRun = new Promise((resolve) =>
            setTimeout(() => {
              observer.disconnect();
              resolve({ initial, samples, details, maxCalls, frames: Number(d.frames) - initial[0] });
            }, duration),
          );
        },
        { duration, trace },
      );
      if (active) await play(page, game, fixed);
      const { initial, samples, details, maxCalls, frames } = await page.evaluate(() => window.profileRun);
      const result = { ...frameStats(initial, samples), maxCalls };
      if (result.frames !== frames) throw new Error('Coleta incompleta');
      if (!result.frames || !Number.isFinite(result.p95)) throw new Error('Sem quadros medidos');
      if (trace)
        console.log(
          game,
          name,
          runs.length + 1,
          'picos',
          JSON.stringify(peakFrames(initial, samples, details)),
        );
      runs.push(result);
      console.log(game, name, runs.length, JSON.stringify(result));
    }
    for (const [name, runs] of groups) {
      const median = (values) => values.sort((a, b) => a - b)[1];
      const summary = Object.fromEntries(
        ['p50', 'p95', 'frames', 'hudPaints', 'labelPaints', 'animationPaints', 'renderMs', 'maxCalls'].map(
          (key) => [key, median(runs.map((run) => run[key]))],
        ),
      );
      summary.byFrame = Object.fromEntries(
        Object.keys(runs[0].byFrame).map((key) => {
          const values = runs.map((run) => run.byFrame[key]);
          const p95 = values.map((v) => v.p95);
          return [
            key,
            { frames: median(values.map((v) => v.frames)), p95: p95.includes(null) ? null : median(p95) },
          ];
        }),
      );
      console.log(game, name, ref ?? 'local', 'medianas', JSON.stringify(summary));
    }
    await page.close();
  }
} finally {
  await browser.close();
}
