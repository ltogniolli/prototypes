import { Raycaster, Vector2, Vector3, type Camera, type Object3D } from 'three';

export type Rect = { x: number; y: number; width: number; height: number };
export type Widget =
  | {
      kind: 'text';
      value: string;
      color?: string;
      font?: string;
      align?: CanvasTextAlign;
      lineHeight?: number;
    }
  | { kind: 'icon'; image: CanvasImageSource }
  | { kind: 'progress'; fraction: number; color: string }
  | { kind: 'deadline'; value: string; color: string; font: string; plate?: string }
  | {
      kind: 'button';
      id: string;
      label: string;
      action: () => void;
      disabled?: boolean;
      selected?: boolean;
      color?: string;
      font?: string;
    }
  | {
      kind: 'panel' | 'row' | 'column' | 'grid';
      children: Widget[];
      color?: string;
      gap?: number;
      columns?: number;
    };

export function pickObject(
  pointer: Pick<MouseEvent, 'clientX' | 'clientY'>,
  camera: Camera,
  viewport: Rect,
  objects: Object3D[],
) {
  if (viewport.width <= 0 || viewport.height <= 0) return;
  const x = (pointer.clientX - viewport.x) / viewport.width;
  const y = (pointer.clientY - viewport.y) / viewport.height;
  if (x < 0 || x > 1 || y < 0 || y > 1) return;
  const ray = new Raycaster();
  ray.setFromCamera(new Vector2(2 * x - 1, 1 - 2 * y), camera);
  return ray.intersectObjects(objects, true)[0];
}

export function projectAnchor(point: Vector3, camera: Camera, viewport: Rect) {
  const p = point.clone().project(camera);
  return {
    x: viewport.x + ((p.x + 1) * viewport.width) / 2,
    y: viewport.y + ((1 - p.y) * viewport.height) / 2,
  };
}

export function panel(ctx: CanvasRenderingContext2D, r: Rect, color: string, radius = 0) {
  if (r.width <= 0 || r.height <= 0) return;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(r.x, r.y, r.width, r.height, Math.min(radius, r.width / 2, r.height / 2));
  ctx.fill();
}

export function label(
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  font: string,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.font = font;
  ctx.fillText(value, x, y);
}

export function paintWidget(
  ctx: CanvasRenderingContext2D,
  widget: Widget,
  r: Rect,
  register?: (r: Rect, button: Extract<Widget, { kind: 'button' }>) => void,
) {
  if (r.width <= 0 || r.height <= 0) return;
  switch (widget.kind) {
    case 'deadline':
      if (widget.plate) panel(ctx, r, widget.plate, r.height / 2);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      label(ctx, widget.value, r.x + r.width / 2, r.y + r.height / 2, widget.font, widget.color);
      ctx.restore();
      return;
    case 'text': {
      ctx.save();
      ctx.beginPath();
      ctx.rect(r.x, r.y, r.width, r.height);
      ctx.clip();
      ctx.font = widget.font ?? '14px system-ui';
      ctx.fillStyle = widget.color ?? '#eeeadd';
      ctx.textAlign = widget.align ?? 'left';
      ctx.textBaseline = 'top';
      const x = r.x + (ctx.textAlign === 'center' ? r.width / 2 : ctx.textAlign === 'right' ? r.width : 0);
      let y = r.y;
      const height = widget.lineHeight ?? 18;
      for (const paragraph of widget.value.split('\n')) {
        let line = '';
        for (const word of paragraph.split(/\s+/)) {
          const next = line ? line + ' ' + word : word;
          if (line && ctx.measureText(next).width > r.width) {
            ctx.fillText(line, x, y);
            y += height;
            line = word;
          } else line = next;
        }
        ctx.fillText(line, x, y);
        y += height;
      }
      ctx.restore();
      return;
    }
    case 'icon':
      ctx.drawImage(widget.image, r.x, r.y, r.width, r.height);
      return;
    case 'progress':
      panel(ctx, r, '#192c32', 3);
      panel(ctx, { ...r, width: r.width * Math.min(1, Math.max(0, widget.fraction)) }, widget.color, 3);
      return;
    case 'button':
      ctx.save();
      if (widget.disabled) ctx.globalAlpha *= 0.5;
      panel(ctx, r, widget.color ?? (widget.selected ? '#427563' : '#30434a'), 5);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = widget.font ?? '13px system-ui';
      ctx.fillStyle = '#fff';
      ctx.fillText(widget.label, r.x + r.width / 2, r.y + r.height / 2, Math.max(1, r.width - 8));
      ctx.restore();
      register?.(r, widget);
      return;
  }
  if (widget.color) panel(ctx, r, widget.color, 5);
  const count = widget.children.length;
  if (!count) return;
  const cols = widget.kind === 'row' ? count : widget.kind === 'grid' ? Math.max(1, widget.columns ?? 2) : 1;
  const rows = Math.ceil(count / cols),
    gap = widget.gap ?? 0;
  const width = (r.width - (cols - 1) * gap) / cols,
    height = (r.height - (rows - 1) * gap) / rows;
  widget.children.forEach((child, i) =>
    paintWidget(
      ctx,
      child,
      {
        x: r.x + (i % cols) * (width + gap),
        y: r.y + Math.floor(i / cols) * (height + gap),
        width,
        height,
      },
      register,
    ),
  );
}
