import { mount } from '../src/engine/stage';
import { Scene, OrthographicCamera, Vector3, Mesh, BoxGeometry, MeshNormalMaterial } from 'three';

document.body.replaceChildren();
const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
camera.position.z = 2;
const point = new Vector3();
const scene = new Scene();
const cube = new Mesh(new BoxGeometry(0.22, 0.22, 0.22), new MeshNormalMaterial());
cube.rotation.set(0.32, 0.45, 0.1);
scene.add(cube);
const theme = {
  panel: '#123',
  card: '#234',
  line: '#456',
  title: '#fff',
  text: '#eed',
  accent: '#ffd',
  primary: '#674',
  hover: '#576',
  scrim: '#111a',
};
const stage = mount({
  surfaces: () => [{ scene, camera, viewport: () => new DOMRect(0, 0, innerWidth, innerHeight) }],
  widgets: () => [
    {
      id: 'world',
      placement: {
        point,
        camera,
        viewport: { x: 0, y: 0, width: innerWidth, height: innerHeight },
        width: 100,
        height: 44,
      },
      widget: {
        kind: 'button',
        id: 'open',
        label: 'Abrir',
        theme,
        action() {
          stage?.showDialog(
            {
              title: 'Pausa',
              eyebrow: 'Teste',
              description: 'Partida em pausa',
              choices: [
                {
                  id: 'turquoise',
                  title: 'Turquesa',
                  description: 'Mover o cubo na cena.',
                  action() {
                    moveCube(0.3);
                  },
                },
              ],
              actions: [{ label: 'Fechar', id: 'close', action: () => stage?.closeDialog() }],
            },
            theme,
          );
        },
      },
    },
    {
      id: 'hud',
      placement: { screen: { x: 10, y: 10, width: 120, height: 44 } },
      widget: {
        kind: 'button',
        id: 'move',
        label: 'Mover',
        theme,
        action() {
          moveCube(0.6);
        },
      },
    },
  ],
});

export function moveCube(x: number, z = 0) {
  point.set(x, 0, z);
  cube.position.copy(point);
  stage?.invalidate();
}
