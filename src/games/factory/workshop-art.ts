import { Preview } from '../../engine/preview';

export function workshopArt() {
  const art = new Preview('#151621', '#654032');
  const part = art.part.bind(art);
  const brass = '#e3a058',
    copper = '#b46634';
  for (let i = 0; i < 17; i++) {
    const x = -12 + i * 1.5;
    part('box', i % 2 ? '#393746' : '#32323b', x, -0.42, -3, 1.46, 8, 0.34);
    for (const y of [-1, 1]) part('sphere', brass, x + 0.5, y * 2, -2.8, 0.14, 0.14, 0.14);
  }
  for (const y of [-2.1, 1.53]) {
    part('cylinder', copper, 0, y, -1.5, 0.45, 25, 0.45).rotation.z = Math.PI / 2;
    for (let i = -4; i <= 4; i++)
      part('cylinder', brass, i * 3, y, -1.5, 0.64, 0.36, 0.64).rotation.z = Math.PI / 2;
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = (8.2 + i * 1.3) * side;
      part('cylinder', i % 2 ? brass : copper, x, 0, -0.5, 0.84, 8, 0.84);
      for (const y of [-1.4, 1.4]) part('cylinder', '#73412a', x, y, -0.5, 1.04, 0.37, 1.04);
    }
    const x = side * 7;
    for (let i = 0; i < 14; i++) {
      const a = (i * Math.PI) / 7;
      part('box', copper, x + 1.85 * Math.cos(a), 1.85 * Math.sin(a), 0.75, 0.5, 0.44, 0.3).rotation.z = a;
    }
    for (const [size, z, tint] of [
      [3.65, 0.8, copper],
      [3.25, 1, brass],
      [2.84, 1.2, '#1a282b'],
    ] as const)
      part('cylinder', tint, x, 0, z, size, 0.4, size).rotation.x = Math.PI / 2;
    for (let j = 0; j < 13; j++) {
      const a = (j * Math.PI) / 12;
      part(
        'box',
        j > 9 ? '#ff765a' : '#ffdfa8',
        x + 1.14 * Math.cos(a),
        1.14 * Math.sin(a),
        1.5,
        0.25,
        0.06,
        0.1,
      ).rotation.z = a;
    }
    part('box', '#ff9950', x + side * 0.26, 0.27, 1.63, 0.11, 1.46, 0.08).rotation.z = -side * 0.72;
    part('sphere', brass, x, 0, 1.78, 0.39, 0.39, 0.25);
  }
  part('box', '#643a26', 0, -1.89, 0.88, 25, 0.38, 4);
  part('box', brass, 0, -1.74, 2.9, 25, 0.12, 0.09);
  const colors = ['#fcb846', '#4fc9bc', '#b886ff', '#ec7365', '#64bded'];
  colors.forEach((c, i) => {
    const x = (i - 2) * 1.87,
      h = [1.67, 2.35, 2.82, 2.35, 1.67][i];
    part('cylinder', c, x, -1.67 + h / 2, 1, 1.37, h, 1.37);
    part('sphere', c, x, -1.68 + h, 1, 1.37, 1, 1.37);
    part('cylinder', '#b7c8bb', x, h - 1.14, 1, 0.62, 0.58, 0.62);
    part('cylinder', '#e5af65', x, h - 0.78, 1, 0.76, 0.22, 0.76);
    part('cylinder', '#834b29', x, h - 0.59, 1, 0.55, 0.23, 0.55);
    part('box', '#f5e9c8', x - 0.42, h * 0.52 - 1.55, 1.54, 0.09, h * 0.67, 0.08);
    part('cylinder', '#242034', x, h * 0.36 - 1.56, 1, 1.41, 0.71, 1.41);
    part('box', brass, x, h * 0.36 - 1.56, 1.72, 0.39, 0.39, 0.04).rotation.z = 0.785;
  });
  return art.build();
}
