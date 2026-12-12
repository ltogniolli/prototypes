import { bindRegion } from '../../engine/hud';
import { fitOrbit } from '../../engine/orbit';
import { smooth } from '../../engine/animation';
import { Airships } from './airships';
import {
  AmbientLight,
  BoxGeometry,
  Color,
  ConeGeometry,
  DirectionalLight,
  InstancedMesh,
  MeshLambertMaterial,
  Object3D,
  OrthographicCamera,
  Scene,
  Vector3,
} from 'three';
import { pickObject, projectAnchor, panel } from '../../engine/widgets';
import type { Presentation } from '../../engine/stage';
import {
  G,
  ui,
  FC,
  CAT,
  CAT_ICON,
  TERRAIN,
  jobProgress,
  visibleM,
  canMoveTo,
  moveCost,
  inReach,
  sec,
  richTier,
  BAL,
  type Tile,
} from './simulation';

const point = (n: Tile) =>
  new Vector3(
    (n.x - 4) * 118,
    !n.known ? 0 : ({ mountain: 12, water: -5, ruin: 6 }[n.terrain] ?? 2),
    (n.y - 2.5) * 103,
  );
const gold = '#ffda8b',
  tau = Math.PI * 2;
type Site = {
  focusable: boolean;
  id: number;
  claim?: number;
  label: string;
  x: number;
  y: number;
  size: number;
};
export function atlasView(
  glyph: (key: string) => HTMLImageElement | undefined,
  rewards: () => readonly { node: number; text: string; type: string }[],
  running: () => boolean,
  select: (id: number) => void,
) {
  const scene = new Scene();
  scene.background = new Color('#162b30');
  const camera = new OrthographicCamera(-550, 550, 320, -320, 1, 5000);
  const map = document.getElementById('map')!,
    world = document.getElementById('world')!;
  const sun = new DirectionalLight(0xffebc4, 2.25);
  sun.position.set(-400, 900, 450);
  scene.add(new AmbientLight(0xe0f3ff, 1.8), sun);
  const material = new MeshLambertMaterial({ flatShading: true });
  const ground = new InstancedMesh(new BoxGeometry(), material, 54);
  const blocks = new InstancedMesh(new BoxGeometry(), material, 54 * 12 + 32);
  // Five trees per tile with three layers each, plus the camps.
  const cones = new InstancedMesh(new ConeGeometry(0.5, 1, 5), material, 54 * 15 + 16);
  for (const mesh of [ground, blocks, cones]) {
    mesh.frustumCulled = false;
    scene.add(mesh);
  }
  const cursor = new Object3D();
  function place(
    mesh: InstancedMesh,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    angle = 0,
  ) {
    cursor.position.set(x, y, z);
    cursor.scale.set(w, h, d);
    cursor.rotation.y = angle;
    cursor.updateMatrix();
    mesh.setMatrixAt(mesh.count, cursor.matrix);
    mesh.setColorAt(mesh.count++, new Color(color));
  }
  let version = '',
    previous: Tile[] | undefined;
  function terrain() {
    const key = G.mapVer + '/' + G.factions.map((f) => f.camp).join(',');
    if (previous === G.nodes && version === key) return;
    version = key;
    previous = G.nodes;
    ground.count = blocks.count = cones.count = 0;
    for (const n of G.nodes) {
      const { x, y, z } = point(n);
      place(ground, n.known ? TERRAIN[n.terrain].f : '#1b3339', x, y - 10, z, 116, 20, 101);
      if (!n.known) continue;
      const camp = G.factions.findIndex((f) => f.camp === n.id);
      if (camp >= 0) {
        place(blocks, '#63553d', x - 22, y + 1, z + 18, 43, 2, 37);
        place(cones, '#efac52', x - 24, y + 21, z + 17, 52, 40, 46, Math.PI / 6);
        place(cones, '#683e2c', x - 16, y + 10, z + 28, 17, 19, 17);
        place(blocks, '#b6874c', x + 30, y + 6, z + 18, 14, 12, 14);
        place(blocks, '#644324', x + 30, y + 8, z + 18, 15, 2, 15);
        place(blocks, '#ffe294', x + 25, y + 4, z + 34, 8, 8, 8);
        place(blocks, '#76563b', x - 24, y + 30, z + 17, 3, 60, 3);
        place(blocks, FC[camp], x - 14, y + 54, z + 17, 20, 11, 2);
      }
      for (let i = 0; i < 5; i++) {
        const dx = x + ((n.id * 31 + i * 41) % 86) - 43,
          dz = z + ((n.id * 17 + i * 29) % 74) - 37,
          h = 24 + ((i * 17 + n.id) % 23);
        if (camp >= 0 && dz > z - 7) continue;
        switch (n.terrain) {
          case 'forest':
            place(blocks, '#563f27', dx, y + 6, dz, 4, 13, 4);
            place(blocks, '#294638', dx + 4, y + 0.45, dz - 3, 18, 0.7, 14, i);
            for (let k = 0; k < 3; k++) {
              const diameter = 28 - k * 5;
              const colors = i % 2 ? ['#1d473c', '#29614d', '#4b8056'] : ['#304d3b', '#4c7754', '#709869'];
              place(
                cones,
                colors[k],
                dx,
                y + 5 + h * (0.28 + k * 0.23),
                dz,
                diameter,
                h * 0.58,
                diameter,
                i + k * 0.21,
              );
            }
            break;
          case 'mountain':
            if (i > 2) break;
            place(cones, '#838c82', dx, y + h * 0.7, dz, 53, h * 1.4, 50, i);
            place(cones, '#e7eddb', dx, y + h * 1.22, dz, 15, h * 0.4, 14, i);
            break;
          case 'water':
            place(blocks, '#71b4ba', dx, y + 1, dz, 16 + i, 1, 2);
            place(blocks, '#4c939e', dx + 5, y + 0.7, dz - 5, 11, 0.8, 2);
            if (i === 0) place(cones, '#41656a', dx - 12, y + 2, dz, 12, 8, 9);
            break;
          case 'ruin':
            if (i === 0) place(blocks, '#dfca96', x - 19, y + 34, z - 19, 49, 6, 14);
            else {
              const px = x - 36 + ((i - 1) % 2) * 33,
                pz = z + (i < 3 ? -19 : 16),
                height = i < 3 ? 32 : 14;
              place(blocks, '#bfa77c', px, y + height / 2, pz, 11, height, 11);
              place(blocks, '#958062', px, y + 2, pz, 17, 4, 17);
              place(blocks, '#ecd89e', px, y + height - 2, pz, 15, 4, 15);
            }
            break;
          default:
            place(cones, '#aabc7d', dx, y + 4, dz, 6, 8, 5);
            place(cones, '#96a66a', dx - 5, y + 3, dz + 1, 4, 6, 5);
            if (i === 2) place(blocks, '#c8c6aa', dx + 8, y + 2, dz - 4, 9, 5, 6, 0.5);
        }
      }
    }
    for (const mesh of [ground, blocks, cones]) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.boundingSphere = null;
    }
  }
  const teams = new Airships();
  scene.add(teams);
  let lastTravelTime = -1;
  function travel() {
    lastTravelTime = G.t;
    teams.begin();
    for (const job of G.jobs) {
      const mission = G.missions.find((m) => m.id === job.m);
      const origin = G.nodes[job.from];
      if (!mission || !G.nodes[mission.node].known || (job.f && !origin.known)) continue;
      teams.positionTeam(
        job.id,
        FC[job.f],
        point(origin),
        point(G.nodes[mission.node]),
        jobProgress(job, G.t),
        !!presentation.effects?.reduced,
      );
    }
    teams.finish();
  }
  const volume = new Vector3(1062, 50, 618);
  let follow: { left: number; top: number } | undefined;
  let orbiting = false,
    projectedBlend = -1;
  let iso = true,
    blend = 0,
    area = new DOMRect(),
    scale = 1;
  const buttons = new Map<string, HTMLButtonElement>();
  let selection: HTMLButtonElement | undefined;
  function reveal(focus: HTMLElement) {
    map.scrollTo(
      focus.offsetLeft + focus.offsetWidth / 2 - map.clientWidth / 2,
      focus.offsetTop + focus.offsetHeight / 2 - map.clientHeight / 2,
    );
    area = world.getBoundingClientRect();
  }
  const project = (p: Vector3) => projectAnchor(p, camera, area);
  function sync(force = true) {
    if (!G) return;
    const box = world.getBoundingClientRect();
    const projected = projectedBlend === blend && area.width === box.width && area.height === box.height;
    area = box;
    if (!force && projected) return;
    if (!area.width || !area.height) return;
    projectedBlend = blend;
    scale = fitOrbit(camera, area, volume, {
      bearing: ((1 - blend) * Math.PI) / 4,
      elevation: (1 - blend) * Math.atan(1 / Math.sqrt(2)) + (blend * Math.PI) / 2,
      distance: (1 - blend) * 950 * Math.sqrt(3) + blend * 1500,
      width: 1210 - 120 * blend,
      height: 745 - 90 * blend,
    });
    const sites: Site[] = [];
    const missions = visibleM();
    for (const n of G.nodes) {
      const { x, y } = project(point(n)),
        m = missions.find((m) => m.node === n.id),
        claim = G.claims.find((c) => c.node === n.id);
      const camp = G.factions.findIndex((f) => f.camp === n.id && (n.known || !f));
      const label =
        ui.moving && canMoveTo(n)
          ? 'Acampar em ' + TERRAIN[n.terrain].n
          : m && n.known
            ? m.n + ', ' + CAT[m.c] + ', ' + m.points + ' de prestígio'
            : camp >= 0
              ? 'Acampamento ' + G.factions[camp].n
              : m
                ? 'Sinal distante'
                : n.known
                  ? TERRAIN[n.terrain].n
                  : 'Região desconhecida';
      sites.push({
        id: n.id,
        label,
        x,
        y,
        size: Math.max(32, scale * 50),
        focusable: ui.moving ? canMoveTo(n) : camp === 0 || (!!m && n.known),
      });
      if (claim)
        sites.push({
          id: n.id,
          focusable: true,
          claim: claim.id,
          label: claim.title,
          x: x + (m ? 24 : 0),
          y: y - (m ? 24 : 0),
          size: 32,
        });
    }
    const keep = new Set<string>();
    let nextSelection: HTMLButtonElement | undefined;
    for (const site of sites) {
      const { id, label, x, y, size, claim } = site;
      const key = claim == null ? 'n' + id : 'c' + claim;
      keep.add(key);
      let b = buttons.get(key);
      if (!b) {
        b = document.createElement('button');
        b.type = 'button';
        if (claim == null) {
          b.dataset.node = String(id);
          b.className = 'mapnode';
        } else {
          b.dataset.claim = String(claim);
          b.className = 'claim';
        }
        buttons.set(key, b);
        world.append(b);
      }
      const selected =
        claim != null ? ui.claim === claim : missions.some((m) => m.id === ui.mission && m.node === id);
      if (selected) nextSelection = b;
      if (b.classList.contains('sel') !== selected) b.classList.toggle('sel', selected);
      if (b.ariaLabel !== label) b.ariaLabel = label;
      const tab = site.focusable ? 0 : -1;
      if (b.tabIndex !== tab) b.tabIndex = tab;
      const css =
        'left:' +
        (x - area.x - size / 2) +
        'px;top:' +
        (y - area.y - size / 2) +
        'px;width:' +
        size +
        'px;height:' +
        size +
        'px';
      if (b.dataset.box !== css) {
        b.dataset.box = css;
        b.style.cssText = css;
      }
    }
    for (const [k, b] of buttons)
      if (!keep.has(k)) {
        b.remove();
        buttons.delete(k);
      }
    // Follow a new destination once. Simulation ticks must respect manual panning.
    if (nextSelection && nextSelection !== selection) reveal(nextSelection);
    selection = nextSelection;
  }
  function center() {
    sync(false);
    if (!G) return;
    const focus =
      world.querySelector<HTMLElement>('.tut-target') ?? selection ?? buttons.get('n' + G.factions[0].camp);
    if (focus) reveal(focus);
  }
  world.dataset.surfaceInput = '';
  map.dataset.view = 'iso';
  function switchView(invalidateScene: () => void, invalidate: () => void) {
    iso = !iso;
    map.dataset.view = iso ? 'iso' : 'front';
    const from = blend,
      to = iso ? 0 : 1;
    const fx = presentation.effects!;
    follow = { left: map.scrollLeft, top: map.scrollTop };
    fx.timeline.play('atlas-camera', [
      {
        ms: 420 * Math.abs(to - from),
        ease: smooth,
        apply(p) {
          orbiting = p < 1;
          blend = p === 1 ? to : from + (to - from) * p;
          // Manual scrolling takes priority even before the camera settles.
          if (follow && (map.scrollLeft !== follow.left || map.scrollTop !== follow.top)) follow = undefined;
          if (orbiting) invalidateScene();
          else invalidate();
        },
      },
    ]);
  }
  let startX = 0,
    startY = 0,
    drag = false,
    originX = 0,
    originY = 0,
    pointer = -1;
  world.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = e.pointerId;
    originX = map.scrollLeft;
    originY = map.scrollTop;
    startX = e.clientX;
    startY = e.clientY;
    drag = false;
  });
  world.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointer || !(e.buttons & 1)) return;
    const dx = e.clientX - startX,
      dy = e.clientY - startY;
    if (!drag && Math.hypot(dx, dy) <= 7) return;
    if (!drag && e.pointerType === 'mouse') world.setPointerCapture(pointer);
    drag = true;
    if (e.pointerType === 'mouse') map.scrollTo(originX - dx, originY - dy);
  });
  world.addEventListener('pointerup', () => (pointer = -1));
  world.addEventListener('pointercancel', () => {
    pointer = -1;
    drag = false;
  });
  world.addEventListener(
    'click',
    (e) => {
      if (drag && e.detail) {
        e.stopPropagation();
        return;
      }
      if ((e.target as Element).closest('button')) return;
      const hit = pickObject(e, camera, world.getBoundingClientRect(), [ground]);
      if (hit?.instanceId != null) select(G.nodes[hit.instanceId].id);
    },
    true,
  );
  function paintLabels(ctx: CanvasRenderingContext2D, box: DOMRect) {
    if (!G) return;
    area = box;
    const at = (id: number) => project(point(G.nodes[id]));
    const goldText = (x: number, y: number, text: string, color = gold) => {
      ctx.font = 'bold 11px system-ui';
      ctx.textAlign = 'center';
      const w = ctx.measureText(text).width + 10;
      panel(ctx, { x: x - w / 2, y: y - 8, width: w, height: 16 }, '#0d1c21ef', 6);
      ctx.fillStyle = color;
      ctx.fillText(text, x, y + 4);
    };
    function line(a: number, b: number, color: string, width: number) {
      const p = at(a),
        q = at(b);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    function reach(id: number, r: number, color: string) {
      const p = point(G.nodes[id]);
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (tau * i) / 72,
          q = project(p.clone().add(new Vector3(118 * r * Math.cos(a), 0, 103 * r * Math.sin(a))));
        ctx.lineTo(q.x, q.y);
      }
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const camp = G.factions[0].camp,
      ms = visibleM(),
      boss = G.herald ?? ms.find((m) => m.boss);
    reach(camp, BAL.reach[0], G.campMove ? '#a7edbd55' : '#a7edbdbb');
    if (G.oldCamp && G.oldCamp.until > G.t) reach(G.oldCamp.id, BAL.reach[0], '#e7cc8b88');
    if (ui.moving && boss) reach(boss.node, BAL.bossReach, gold);
    for (const n of G.nodes) {
      if (!n.known) continue;
      for (const off of [1, 9]) {
        const b = G.nodes[n.id + off];
        if (b?.known && (off === 9 || b.y === n.y) && n.terrain !== 'water' && b.terrain !== 'water')
          line(n.id, b.id, '#e4dbb54d', 1);
      }
      for (let i = 0; i < richTier(n) * 2; i++) {
        const p = project(
          point(n).add(new Vector3(i === 0 || i === 3 ? -41 : 41, 1, i === 1 || i === 3 ? 31 : -31)),
        );
        ctx.fillStyle = gold;
        ctx.font = '12px system-ui';
        ctx.fillText('✦', p.x, p.y);
      }
    }
    for (const j of G.jobs) {
      const m = ms.find((m) => m.id === j.m);
      if (m && G.nodes[m.node].known && (!j.f || G.nodes[j.from].known)) line(j.from, m.node, FC[j.f], 2);
    }
    if (G.campMove) line(camp, G.campMove.id, gold, 2);
    const radius = Math.min(22, Math.max(13, scale * 21));
    function arc(x: number, y: number, r: number, color: string, portion = 1, width = 2, fill = false) {
      ctx.beginPath();
      ctx.arc(x, y, r, -Math.PI / 2, tau * portion - Math.PI / 2);
      if (fill) {
        ctx.fillStyle = '#10232bf5';
        ctx.fill();
      }
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    function badge(x: number, y: number, r: number, key: string, color: string) {
      arc(x, y, r, color, 1, 2, true);
      const img = glyph(key);
      if (img) ctx.drawImage(img, x - r * 0.62, y - r * 0.62, r * 1.24, r * 1.24);
    }
    for (const n of G.nodes) {
      const { x, y } = at(n.id),
        m = ms.find((m) => m.node === n.id),
        c = G.claims.find((c) => c.node === n.id),
        b = buttons.get('n' + n.id);
      const cand = ui.moving && canMoveTo(n);
      if (cand || b?.matches('.tut-target,.sel,:focus-visible,:hover')) {
        ctx.beginPath();
        for (const [dx, dz] of [
          [-56, -49],
          [56, -49],
          [56, 49],
          [-56, 49],
        ]) {
          const p = project(point(n).add(new Vector3(dx, 0, dz)));
          ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.fillStyle = '#ffdb9130';
        ctx.fill();
        ctx.strokeStyle = b?.matches('.sel') ? 'white' : gold;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      const f = G.factions.findIndex((f) => f.camp === n.id);
      if (m && n.known) {
        const mine = m.jobs.find((j) => !j.f);
        const left = Math.max(0, Math.ceil((mine?.end ?? m.expires) - G.t));
        const color = mine ? FC[0] : !m.jobs.length && left <= 10 ? '#ff9896' : gold;
        const r = radius + (m.boss ? 2 : 0);
        badge(x, y, r, m.boss ? 'star' : CAT_ICON[m.c], inReach(m, 0, true) ? '#806748' : '#59666a');
        arc(x, y, r, color, Math.min(1, Math.max(0, (m.expires - G.t) / (m.expires - m.created))));
        m.jobs.forEach((j, k) => arc(x, y, r + 4 + k * 4, FC[j.f], jobProgress(j, G.t), 3));
        goldText(
          x,
          y + r + 10 + m.jobs.length * 3,
          mine
            ? 'você ' + left + 's'
            : (m.follow ? '↳ ' : '') + m.points + ' ' + (m.jobs.length ? 'rival' : left + 's'),
          color,
        );
      } else if (m) {
        arc(x, y, 7, '#e3cf9888');
        arc(x, y, 1, gold);
      } else if (G.herald?.node === n.id) {
        badge(x, y, radius, 'star', gold);
        goldText(x, y + radius + 10, 'surge em ' + sec(G.herald.at - G.ot));
      } else if (f >= 0 && (n.known || !f)) {
        badge(x, y, radius, 'camp', FC[f]);
        goldText(x, y + radius + 10, G.factions[f].n, FC[f]);
      } else if (n.known && (n.visits || n.depletedUntil > G.t))
        badge(x, y, 9, n.depletedUntil > G.t ? 'hourglass' : 'check', '#8da193');
      if (c) badge(x + (m ? 24 : 0), y - (m ? 24 : 0), 15, 'gift', gold);
      if (cand) goldText(x, y - 21, sec(moveCost(n)));
      if (G.campMove?.id === n.id) badge(x, y, 14, 'camp', gold);
    }
    const stack = new Map<number, number>();
    for (const f of rewards()) {
      const { x, y } = at(f.node),
        offset = (stack.get(f.node) ?? 0) + 1;
      stack.set(f.node, offset);
      goldText(x, y - 19 - offset * 18, f.text, f.type === 'rose' ? '#ffa4a2' : gold);
    }
  }
  // Fold labels into the HUD while stationary. Only the orbit needs a
  // second texture so the panels can stay cached as the markers move.
  bindRegion(world, (ctx, box) => {
    if (!orbiting) paintLabels(ctx, box);
  });
  const presentation: Presentation = {
    layout: document.body,
    modalSelector: '#overlay:not([hidden])',
    surfaces: () => [
      { scene, camera, viewport: () => area, paintLabels: orbiting ? paintLabels : undefined },
    ],
    holes: () => new Set([world]),
    update() {
      if (!G) return;
      if (follow) {
        center();
        follow = blend === (iso ? 0 : 1) ? undefined : { left: map.scrollLeft, top: map.scrollTop };
      } else sync(false);
      terrain();
      travel();
    },
    animate() {
      if (!G || !teams.source.children.length || !running() || presentation.effects?.reduced) return false;
      if (G.t !== lastTravelTime) travel();
      return true;
    },
    dispose() {
      teams.dispose();
    },
  };
  return Object.assign(presentation, { select, sync, center, switchView, isometric: () => iso });
}
