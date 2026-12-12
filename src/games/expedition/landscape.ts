import { Preview } from '../../engine/preview';

export function landscape() {
  const art = new Preview('#163e55', '#f7d19a');
  const part = art.part.bind(art);
  part('sphere', '#ffda86', 5.3, 0.4, -8, 1.94, 1.94, 0.28);
  for (let i = 0; i < 9; i++) {
    const x = i * 3.3 - 13,
      h = [4, 5, 6, 4.8, 3.6, 4.2, 3.3, 5.4, 4.6][i];
    const y = -5.15,
      z = -5;
    const c = i % 2 ? '#456271' : '#3a505b';
    part('cone', c, x, y + h / 2, z, 8.5, h, 5).rotation.y = 0.4;
    part('cone', '#dce7d8', x, y + h * 0.88, z, 2.12, h * 0.25, 1.25).rotation.y = 0.4;
  }
  part('box', '#488597', 0, -1.6, -1, 26, 0.24, 14);
  for (let i = 0; i < 18; i++)
    part('box', '#a0d4cd', Math.sin(i * 44) * 7, -1.47, ((i * 7) % 11) - 5, 1 + (i % 3), 0.02, 0.1);
  for (const side of [-1, 1]) {
    part('sphere', '#294c43', 10 * side, -2, -1, 13, 4, 8);
    part('sphere', '#173c37', 11 * side, -2, 2, 13, 3, 8);
  }
  part('sphere', '#5e704c', 1, -2.25, 3, 14, 3, 5);
  function pine(x: number, y: number, z: number, size: number, leaf: string) {
    part('box', '#372c24', x, y + 0.32 * size, z, 0.13 * size, 0.9 * size, 0.13 * size);
    for (let k = 0; k < 3; k++) {
      const w = size * (1.1 - k * 0.2);
      part('cone', leaf, x, y + (1 + k * 0.52) * size, z, w, size * 1.42, w).rotation.y = 0.4;
    }
  }
  for (let i = 0; i < 30; i++) {
    const side = i % 2 ? 1 : -1;
    pine(
      side * (4.2 + ((i * 7) % 23) * 0.38),
      -1.15,
      -1 + ((i * 17) % 19) * 0.12,
      0.52 + (i % 4) * 0.11,
      i % 4 < 2 ? '#225045' : '#2e6150',
    );
  }
  for (let i = 0; i < 10; i++)
    pine((i % 2 ? 1 : -1) * (6.3 + (i % 5) * 1.42), -1.66, 4.25, 1 + ((i * 5) % 9) * 0.14, '#11342f');
  const tent = part('cone', '#eda94a', 1, -0.03, 3, 3.4, 2.05, 2.65);
  tent.rotation.y = Math.PI / 6;
  part('cone', '#683e2c', 1, -0.43, 4, 1.45, 1.36, 0.8);
  part('box', '#623922', 2.74, 0.38, 3, 0.075, 2.65, 0.075);
  part('box', '#f19a3b', 3.28, 1.44, 3, 1, 0.49, 0.08);
  for (let i = 0; i < 9; i++)
    part('sphere', '#c1a877', 1 - i * 0.27, -0.86 - i * 0.065, 4 + i * 0.13, 0.54, 0.09, 0.25);
  for (let i = 0; i < 3; i++)
    for (const k of [-1, 1]) {
      const wing = part(
        'box',
        '#153243',
        -0.6 + i * 1.27 + k * 0.14,
        1.12 + (i % 2) * 0.38,
        -2,
        0.33,
        0.055,
        0.12,
      );
      wing.rotation.z = k * 0.45;
    }
  return art.build();
}
