import { Group, type BufferGeometry, type Mesh, type MeshLambertMaterial } from 'three';

const brass = '#d9984a',
  gold = '#ffd188',
  steel = '#92abbb',
  shadow = '#383443',
  white = '#ffedca';
type Material = (color: string) => Mesh<BufferGeometry, MeshLambertMaterial>;

// All machines share three indexed shapes. Dimensions are local to one square on the workbench.
export function machine(id: string, block: Material, barrel: Material, disk: Material) {
  const model = new Group();
  function piece(
    shape: Material,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    tilt = 0,
  ) {
    const m = shape(color);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.rotation.z = tilt;
    model.add(m);
    return m;
  }
  function wheel(color: string, x: number, y: number, z: number, size: number) {
    const m = piece(disk, color, x, y, z, size, 0.18, size);
    m.rotation.x = Math.PI / 2;
    return m;
  }
  const beam = (c: string, x: number, y: number, z: number, w: number, h: number, angle = 0) =>
    piece(block, c, x, y, z, w, h, 0.1, angle);
  const tube = (c: string, x: number, y: number, z: number, w: number, h: number, angle = 0) =>
    piece(barrel, c, x, y, z, w, h, w, angle);
  function tank(x: number, color: string) {
    tube(color, x, -0.02, 0, 0.42, 0.5);
    tube(gold, x, 0.22, 0, 0.49, 0.07);
    tube(brass, x, -0.27, 0, 0.49, 0.09);
    tube(steel, x, 0.34, 0, 0.18, 0.18);
    beam(white, x - 0.11, 0.02, 0.19, 0.035, 0.23);
  }
  beam('#422f28', 0, -0.404, -0.1, 0.81, 0.115);
  beam(brass, 0, -0.36, 0.02, 0.86, 0.045);
  switch (id) {
    case 'caldeira':
    case 'autoclave': {
      const pressure = id === 'autoclave';
      tank(-0.06, pressure ? steel : '#d85e29');
      tube(brass, 0.24, 0.02, -0.05, 0.08, 0.55);
      tube(brass, 0.3, 0.29, -0.05, 0.1, 0.2, Math.PI / 2);
      wheel(shadow, -0.04, 0.075, 0.22, 0.28);
      wheel(pressure ? '#ff6a55' : white, -0.04, 0.075, 0.27, 0.215);
      beam('#62352a', -0.02, 0.1, 0.33, 0.035, 0.12, -0.67);
      for (const x of [-0.16, -0.055, 0.05])
        beam(pressure ? '#de5652' : '#ffc058', x, -0.16, 0.22, 0.059, 0.105);
      break;
    }
    case 'serpentina':
    case 'criogenica': {
      const ice = id === 'criogenica';
      tube(steel, -0.325, 0.03, 0, 0.1, 0.76);
      tube(steel, 0.325, -0.05, 0, 0.1, 0.62);
      for (let i = 0; i < 4; i++) {
        tube(ice ? '#d3f9ff' : '#4ae5fa', 0, 0.27 - 0.17 * i, 0.09, 0.112, 0.59, 1.71);
        wheel('#2e859f', i % 2 ? -0.27 : 0.27, 0.22 - 0.17 * i, 0.13, 0.135);
      }
      if (ice) for (let i = 0; i < 3; i++) beam(white, 0, 0.03, 0.25, 0.06, 0.68, (i * Math.PI) / 3);
      break;
    }
    case 'injetor':
      tube('#388dbe', -0.14, -0.03, 0, 0.31, 0.59);
      tube(steel, -0.14, 0.25, 0, 0.35, 0.11);
      beam(gold, -0.14, 0.39, 0, 0.23, 0.07);
      tube(steel, 0.2, 0.055, 0, 0.14, 0.63);
      wheel(brass, 0.18, 0.18, 0.1, 0.37);
      wheel('#d8fbff', 0.18, 0.18, 0.16, 0.25);
      beam(shadow, 0.15, 0.205, 0.22, 0.04, 0.15, 0.9);
      beam(white, -0.21, -0.02, 0.13, 0.042, 0.32);
      break;
    case 'redutor':
      tube(brass, 0, -0.1, 0, 0.19, 0.82, Math.PI / 2);
      tube(steel, 0, 0.02, 0.01, 0.11, 0.66);
      wheel('#e37332', 0, 0.115, 0.12, 0.55);
      wheel(shadow, 0, 0.115, 0.17, 0.405);
      for (let i = 0; i < 3; i++) beam(gold, 0, 0.115, 0.23, 0.06, 0.43, (i * Math.PI) / 3);
      wheel(brass, 0, 0.115, 0.32, 0.18);
      break;
    case 'centrifuga':
      wheel(steel, 0, 0.03, 0, 0.84);
      wheel(shadow, 0, 0.03, 0.07, 0.7);
      for (let i = 0; i < 3; i++) {
        const angle = (i * 2 * Math.PI) / 3;
        const x = Math.cos(angle),
          y = Math.sin(angle);
        beam(steel, x * 0.12, 0.03 + y * 0.12, 0.14, 0.3, 0.09, angle);
        wheel('#61e2cd', x * 0.24, 0.03 + y * 0.24, 0.22, 0.18);
      }
      wheel(gold, 0, 0.03, 0.24, 0.24);
      break;
    case 'infusor':
      tank(0, '#4c9774');
      for (const side of [-1, 1]) {
        tube('#81dc71', 0.115 * side, 0.02, 0.26, 0.17, 0.38, -side * 0.76);
        beam('#f5f5b4', 0.105 * side, 0.005, 0.345, 0.028, 0.32, -side * 0.76);
      }
      beam(gold, 0, -0.13, 0.23, 0.045, 0.22);
      break;
    case 'eter':
      tube(steel, 0, 0.03, 0, 0.34, 0.72);
      for (const x of [-0.25, 0.25]) tube('#b78aff', x, 0, 0, 0.125, 0.57);
      wheel('#632fab', 0, 0.04, 0.14, 0.56);
      beam(white, -0.035, 0.11, 0.25, 0.09, 0.3, -0.55);
      beam(white, 0.035, -0.055, 0.25, 0.09, 0.3, -0.55);
      beam(white, 0, 0.03, 0.25, 0.19, 0.07);
      break;
    case 'alambique':
      tank(-0.12, '#ffbc31');
      tube(gold, 0.1, 0.32, 0.03, 0.09, 0.48, 1.28);
      tube(brass, 0.3, 0.07, 0.02, 0.08, 0.42);
      tube('#77dbda', 0.31, -0.215, 0.03, 0.215, 0.24);
      break;
  }
  return model;
}
