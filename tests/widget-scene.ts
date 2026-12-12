import { mount } from '../src/engine/stage';
import { Scene, OrthographicCamera, Vector3 } from 'three';

document.body.replaceChildren();
const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
camera.position.z = 2;
const point = new Vector3();
const scene = new Scene();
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
  surfaces: () => [
    { element: document.body, scene, camera, viewport: () => new DOMRect(0, 0, innerWidth, innerHeight) },
  ],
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
          point.x = 0.6;
        },
      },
    },
  ],
});
