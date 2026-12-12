import { jobProgress } from './simulation';
import {
  AmbientLight,
  BoxGeometry,
  Color,
  ConeGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshLambertMaterial,
  OrthographicCamera,
  Scene,
  SphereGeometry,
  Vector3,
  type BufferGeometry,
} from 'three';
import { pickObject, projectAnchor } from '../../engine/widgets';
import type { Presentation } from '../../engine/stage';
import type { UiItem } from '../../engine/interface';
import type { Tile, Mission, Job } from './simulation';

type Atlas = {
  nodes: Tile[];
  camp: number;
  version: number;
  colors: Record<string, { f: string }>;
  time: number;
  running: boolean;
  operationTime: number;
  herald: { node: number; at: number } | null;
  missions: Mission[];
  jobs: Job[];
  factionColors: string[];
};
export const MAP = {
  W: 1100,
  H: 640,
  cw: 118,
  ch: 103,
  x: (n: Tile) => 70 + n.x * 118,
  y: (n: Tile) => 58 + n.y * 103,
};
const viewport = { x: 0, y: 0, width: MAP.W, height: MAP.H };
const ground = (x: number, y: number) => new Vector3(x - MAP.W / 2, 0, y - MAP.H / 2);
const location = (n: Tile) => ground(MAP.x(n), MAP.y(n));

export function atlasView(read: () => Atlas | null): Presentation {
  const scene = new Scene();
  scene.background = new Color('#182e33');
  const camera = new OrthographicCamera(-550, 550, 320, -320, 1, 5000);
  const atlas = document.querySelector<SVGSVGElement>('#atlas')!;
  const terrain = document.querySelector<SVGGElement>('#terrain')!;
  const dynamic = document.querySelector<SVGGElement>('#dyn')!;
  const button = document.querySelector<HTMLButtonElement>('#camera-toggle')!;
  const land = new Group();
  scene.add(land, new AmbientLight(0xffffff, 1.8));
  const sun = new DirectionalLight(0xffecc2, 2.3);
  sun.position.set(-400, 900, 450);
  scene.add(sun);
  const tile = new BoxGeometry(114, 10, 99),
    tree = new ConeGeometry(11, 31, 6);
  const peak = new ConeGeometry(27, 45, 4),
    ruin = new BoxGeometry(10, 25, 10);
  const tent = new ConeGeometry(26, 40, 4),
    traveler = new SphereGeometry(6, 10, 8);
  const teams = new Map<number, Mesh>(),
    markers = new Map<number, Mesh>();
  const materials = new Map<string, MeshLambertMaterial>();
  let iso = true,
    previous: Tile[] | undefined,
    lastVersion = -1,
    lastCamp = -1;

  function mesh(shape: BufferGeometry, color: string) {
    if (!materials.has(color)) materials.set(color, new MeshLambertMaterial({ color }));
    return new Mesh(shape, materials.get(color)!);
  }
  function place(shape: BufferGeometry, color: string, x: number, y: number, z: number) {
    const model = mesh(shape, color);
    model.position.set(x, y, z);
    land.add(model);
    return model;
  }
  function screenViewport() {
    const transform = atlas.getScreenCTM()!;
    return new DOMRect(transform.e, transform.f, MAP.W * transform.a, MAP.H * transform.d);
  }
  function view() {
    camera.position.set(iso ? 950 : 0, iso ? 950 : 1500, iso ? 950 : 0.001);
    camera.zoom = iso ? 0.86 : 1;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const project = (x: number, y: number) => projectAnchor(ground(x, y), camera, viewport);
    const origin = project(0, 0),
      east = project(1, 0),
      south = project(0, 1);
    const matrix = [
      east.x - origin.x,
      east.y - origin.y,
      south.x - origin.x,
      south.y - origin.y,
      origin.x,
      origin.y,
    ];
    dynamic.setAttribute('transform', iso ? 'matrix(' + matrix.join(' ') + ')' : 'translate(0)');
    terrain.setAttribute('transform', dynamic.getAttribute('transform')!);
    atlas.dataset.view = iso ? 'iso' : 'front';
    atlas
      .querySelectorAll<SVGRectElement>(':scope > rect')
      .forEach((el) => (el.style.display = iso ? 'none' : ''));
    button.textContent = iso ? 'Vista frontal' : 'Vista isométrica';
    button.setAttribute('aria-label', 'Alternar câmera: ' + button.textContent);
    const inverse = new DOMMatrix(matrix).inverse();
    const upright = iso
      ? 'matrix(' +
        [inverse.a * 0.82, inverse.b * 0.82, inverse.c * 0.82, inverse.d * 0.82, 0, 0].join(',') +
        ')'
      : 'none';
    atlas.style.setProperty('--billboard', upright);
  }
  button.onclick = () => {
    const focus =
      dynamic.querySelector('.tut-target, .sel') ??
      dynamic.querySelector('[data-node="' + read()?.camp + '"]');
    const before = focus?.getBoundingClientRect();
    iso = !iso;
    view();
    if (before && focus) {
      const after = focus.getBoundingClientRect();
      atlas.parentElement!.scrollLeft += (after.left + after.right - before.left - before.right) / 2;
    }
  };
  view();
  // The semantic SVG targets take priority over the terrain behind them.
  atlas.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || event.target.closest('[data-node],[data-claim]')) return;
    const hit = pickObject(event, camera, screenViewport(), [...markers.values()]);
    if (!hit) return;
    const node = dynamic.querySelector('[data-node="' + hit.object.userData.node + '"]');
    node?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });

  let moving = false;
  function updateTeams(data: Atlas) {
    const active = new Set<number>();
    for (const job of data.jobs) {
      const mission = data.missions.find((m) => m.id === job.m);
      const origin = data.nodes[job.from];
      if (!mission || !data.nodes[mission.node].known || (job.f && !origin.known)) continue;
      active.add(job.id);
      if (!teams.has(job.id)) {
        const model = mesh(traveler, data.factionColors[job.f]);
        scene.add(model);
        teams.set(job.id, model);
      }
      const model = teams.get(job.id)!;
      const fraction = jobProgress(job, data.time);
      model.position.copy(location(origin)).lerp(location(data.nodes[mission.node]), fraction);
      model.position.y = 8;
    }
    moving = active.size > 0;
    for (const [id, model] of teams)
      if (!active.has(id)) {
        scene.remove(model);
        teams.delete(id);
      }
  }

  function labels(data: Atlas): UiItem[] {
    const items: UiItem[] = [];
    const box = screenViewport();
    const scale = (box.width / MAP.W) * (iso ? 0.82 : 1);
    function add(id: number, value: string, offset: number, color: string) {
      const marker = markers.get(id);
      if (!marker) return;
      const size = Math.max(9, Math.min(13, 12 * scale));
      items.push({
        id: 'site-' + id,
        placement: {
          point: marker.position,
          camera,
          viewport: box,
          width: Math.max(38, value.length * size * 0.62 + 12),
          height: size + 6,
          offsetY: offset * scale - (5 * box.width) / MAP.W,
        },
        widget: { kind: 'deadline', value, font: 'bold ' + size + 'px system-ui', color, plate: '#102126' },
      });
    }
    for (const mission of data.missions) {
      if (!data.nodes[mission.node].known) continue;
      const mine = mission.jobs.find((job) => job.f === 0);
      const remaining = Math.ceil(Math.max(0, (mine?.end ?? mission.expires) - data.time));
      const value = mine
        ? 'você ' + remaining + 's'
        : (mission.follow ? '↳ ' : '') +
          mission.points +
          ' ' +
          (mission.jobs.length ? 'rival' : remaining + 's');
      const color = mine ? '#94dfbe' : !mission.jobs.length && remaining <= 10 ? '#ff9f9d' : '#f3d697';
      add(mission.node, value, (mission.boss ? 42 : 38) + mission.jobs.length * 5.5, color);
    }
    if (data.herald)
      add(
        data.herald.node,
        'surge em ' + Math.ceil(data.herald.at - data.operationTime) + 's',
        41,
        '#f3d697',
      );
    return items;
  }
  return {
    layout: document.body,
    modalSelector: '#overlay:not([hidden])',
    surfaces: () => [{ element: atlas, scene, camera, viewport: screenViewport }],
    slots() {
      const data = read();
      return new Map([[atlas, data ? labels(data) : []]]);
    },
    animate() {
      if (!moving) return false;
      const data = read();
      if (!data?.running) return false;
      updateTeams(data);
      return moving;
    },
    update() {
      const data = read();
      if (!data) return;
      updateTeams(data);
      if (data.nodes === previous && data.version === lastVersion && data.camp === lastCamp) return;
      previous = data.nodes;
      lastVersion = data.version;
      lastCamp = data.camp;
      land.clear();
      markers.clear();
      for (const node of data.nodes) {
        const p = location(node);
        const model = place(tile, node.known ? data.colors[node.terrain].f : '#182b31', p.x, -6, p.z);
        model.userData.node = node.id;
        markers.set(node.id, model);
        if (!node.known) continue;
        for (let i = 0; i < 3; i++) {
          const x = p.x - 32 + i * 26,
            z = p.z + ((node.id * 13 + i * 11) % 32) - 22;
          if (node.terrain === 'forest') place(tree, '#375c47', x, 14, z);
          if (node.terrain === 'mountain') place(peak, '#929888', x, 19, z);
          if (node.terrain === 'ruin') place(ruin, '#bea77c', x, 12, z);
        }
        if (node.id === data.camp) place(tent, '#eed09a', p.x - 21, 18, p.z + 14);
      }
    },
  };
}
