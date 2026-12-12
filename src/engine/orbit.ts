import type { OrthographicCamera, Vector3 } from 'three';

type Frame = { width: number; height: number };
type Orbit = Frame & { bearing: number; elevation: number; distance: number };

// Angles in radians around the scene origin. Keep a minimum framing in world
// units, expanding it if a rotated corner of the centered box would be clipped.
export function fitOrbit(camera: OrthographicCamera, viewport: Frame, size: Vector3, pose: Orbit) {
  camera.rotation.set(-pose.elevation, pose.bearing, 0, 'YXZ');
  camera.position.set(0, 0, pose.distance).applyQuaternion(camera.quaternion);
  camera.updateMatrixWorld();
  const e = camera.matrixWorldInverse.elements;
  const span = (row: number) =>
    Math.abs(e[row]) * size.x + Math.abs(e[row + 4]) * size.y + Math.abs(e[row + 8]) * size.z;
  const scale = Math.min(
    viewport.width / Math.max(pose.width, span(0) + 12),
    viewport.height / Math.max(pose.height, span(1) + 12),
  );
  camera.right = viewport.width / (2 * scale);
  camera.left = -camera.right;
  camera.top = viewport.height / (2 * scale);
  camera.bottom = -camera.top;
  camera.updateProjectionMatrix();
  return scale;
}
