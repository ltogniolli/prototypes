import { Raycaster, Vector2, Vector3, type Camera, type Object3D } from 'three';

export type Rect = { x: number; y: number; width: number; height: number };
export type Theme = {
  panel: string;
  card: string;
  line: string;
  title: string;
  text: string;
  accent: string;
  primary: string;
  hover: string;
  scrim: string;
};
export function wrap(ctx: CanvasRenderingContext2D, value: string, width: number) {
  const lines: string[] = [];
  for (const paragraph of value.split('\n')) {
    let line = '';
    for (const word of paragraph.split(/\s+/)) {
      const next = line ? line + ' ' + word : word;
      if (line && ctx.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
  }
  return lines;
}
export type Widget =
  | {
      kind: 'gauge';
      fraction: number;
      zero: number;
      color: string;
      targets: { fraction: number; minimum: boolean; met: boolean }[];
    }
  | {
      kind: 'actionCard';
      trailingWidth?: number;
      title: string;
      subtitle: string;
      icon?: CanvasImageSource;
      attributes: { icon?: CanvasImageSource; value: string }[];
      note: string;
      status: string;
      progress: number;
      color: string;
      selected: boolean;
      dim: boolean;
      theme: Theme;
    }
  | { kind: 'card' | 'tooltip'; title: string; description: string; theme: Theme }
  | { kind: 'slot'; label: string; active: boolean; theme: Theme }
  | { kind: 'counter'; label: string; value: string; theme: Theme }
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
      // Stroke coordinates use a 24 by 24 view box. The label remains the accessible name.
      icon?: Path2D;
      iconColor?: string;
      id: string;
      label: string;
      action: () => void;
      disabled?: boolean;
      selected?: boolean;
      theme?: Theme;
      hovered?: boolean;
      focused?: boolean;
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
  ray.layers.mask = camera.layers.mask;
  ray.setFromCamera(new Vector2(2 * x - 1, 1 - 2 * y), camera);
  return ray.intersectObjects(objects, true).find(({ object, point }) => {
    for (let node: Object3D | null = object; node; node = node.parent) {
      if (!node.visible) return false;
    }
    return projectAnchor(point, camera, viewport).inDepth;
  });
}

export function projectAnchor(point: Vector3, camera: Camera, viewport: Rect) {
  const p = point.clone().project(camera);
  return {
    // WebGL clip space works with both orthographic and perspective cameras.
    inDepth: p.z >= -1 && p.z <= 1 && Number.isFinite(p.x) && Number.isFinite(p.y),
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
    case 'gauge': {
      ctx.save();
      ctx.translate(r.x + r.width / 2, r.y + (r.height * 50) / 72);
      const scale = Math.min(r.width / 100, r.height / 72);
      ctx.scale(scale, scale);
      const angle = (p: number) => ((-200 + 220 * Math.max(0, Math.min(1, p))) * Math.PI) / 180;
      ctx.lineCap = 'round';
      const arc = (a: number, b: number, radius: number, color: string, width: number) => {
        ctx.beginPath();
        ctx.arc(0, 0, radius, angle(Math.min(a, b)), angle(Math.max(a, b)));
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
      };
      const tick = (value: number, a: number, b: number, color: string, lineWidth: number) => {
        ctx.save();
        ctx.rotate(angle(value));
        ctx.beginPath();
        ctx.moveTo(a, 0);
        ctx.lineTo(b, 0);
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = color;
        ctx.stroke();
        ctx.restore();
      };
      arc(0, 1, 36, '#242a36', 8);
      if (widget.fraction !== widget.zero) arc(widget.zero, widget.fraction, 36, widget.color, 8);
      if (widget.zero > 0) tick(widget.zero, 32, 40, '#101215', 2);
      for (const target of widget.targets) {
        const c = target.met ? '#4ade80' : '#f5b942';
        tick(target.fraction, 41, 48, c, 2.6);
        arc(target.fraction, target.fraction + (target.minimum ? 0.09 : -0.09), 48, c, 2);
      }
      tick(widget.fraction, 0, 30, '#edf0f5', 3);
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, 2 * Math.PI);
      ctx.fillStyle = '#e3b278';
      ctx.fill();
      ctx.restore();
      return;
    }
    case 'actionCard': {
      const t = widget.theme;
      ctx.save();
      ctx.translate(r.x, r.y);
      const w = r.width,
        h = r.height;
      panel(ctx, { x: 0, y: 0, width: w, height: h }, widget.selected ? t.primary : t.card, 10);
      ctx.strokeStyle = widget.selected ? t.accent : t.line;
      ctx.stroke();
      const opacity = ctx.globalAlpha;
      if (widget.dim) ctx.globalAlpha *= 0.62;
      const compact = h < 110;
      if (widget.icon) ctx.drawImage(widget.icon, 8, compact ? 6 : 12, 22, 22);
      ctx.textBaseline = 'top';
      ctx.font = 'bold 12px system-ui';
      ctx.fillStyle = t.title;
      const titleWidth = w - 36 - (widget.trailingWidth ?? 18);
      ctx.fillText(widget.title, 35, compact ? 4 : 9, titleWidth);
      ctx.font = '10px system-ui';
      ctx.fillStyle = t.text;
      ctx.fillText(widget.subtitle, 35, compact ? 19 : 25, widget.trailingWidth ? titleWidth : w - 42);
      ctx.textAlign = 'center';
      widget.attributes.forEach((attr, i) => {
        const x = 6 + ((w - 12) * (i + 0.5)) / widget.attributes.length;
        if (attr.icon) ctx.drawImage(attr.icon, x - (compact ? 12 : 6), compact ? 39 : 43, 12, 12);
        label(ctx, attr.value, x + (compact ? 6 : 0), compact ? 39 : 57, 'bold 12px system-ui', t.text);
      });
      ctx.textAlign = 'left';
      ctx.font = '11px system-ui';
      ctx.fillStyle = t.accent;
      ctx.fillText(widget.note, 8, compact ? 54 : 74, w - 16);
      ctx.globalAlpha = opacity;
      ctx.textAlign = 'right';
      ctx.fillStyle = widget.color;
      ctx.fillText(widget.status, w - 8, h - 19, w * 0.65);
      paintWidget(
        ctx,
        { kind: 'progress', fraction: widget.progress, color: widget.color },
        {
          x: 8,
          y: h - 14,
          width: Math.max(w * 0.22, w - 24 - ctx.measureText(widget.status).width),
          height: 5,
        },
      );
      ctx.restore();
      return;
    }
    case 'slot':
    case 'counter':
    case 'card':
    case 'tooltip': {
      const t = widget.theme;
      ctx.save();
      panel(ctx, r, t.card, 8);
      ctx.strokeStyle = widget.kind === 'slot' && widget.active ? t.accent : t.line;
      ctx.stroke();
      ctx.clip();
      ctx.textBaseline = 'top';
      ctx.font = 'bold 13px system-ui';
      ctx.fillStyle = t.accent;
      if (widget.kind === 'slot' || widget.kind === 'counter') {
        ctx.textAlign = 'center';
        if (widget.kind === 'counter') ctx.font = 'bold 10px system-ui';
        ctx.fillText(
          widget.label,
          r.x + r.width / 2,
          r.y + (widget.kind === 'slot' ? r.height / 2 - 7 : r.height * 0.14),
          r.width - 8,
        );
        if (widget.kind === 'counter') {
          ctx.font = 'bold ' + Math.min(18, r.height * 0.36) + 'px system-ui';
          ctx.fillStyle = t.title;
          ctx.fillText(widget.value, r.x + r.width / 2, r.y + r.height * 0.47, r.width - 8);
        }
      } else {
        ctx.fillText(widget.title, r.x + 12, r.y + 10, r.width - 24);
        paintWidget(
          ctx,
          { kind: 'text', value: widget.description, lineHeight: 18, font: '13px system-ui', color: t.text },
          { x: r.x + 12, y: r.y + 32, width: r.width - 24, height: r.height - 32 },
        );
      }
      ctx.restore();
      return;
    }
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
      for (const line of wrap(ctx, widget.value, r.width)) {
        ctx.fillText(line, x, y, r.width);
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
      panel(
        ctx,
        { x: r.x, y: r.y, height: r.height, width: r.width * Math.min(1, Math.max(0, widget.fraction)) },
        widget.color,
        3,
      );
      return;
    case 'button':
      ctx.save();
      if (widget.disabled) ctx.globalAlpha *= 0.5;
      const t = widget.theme;
      panel(
        ctx,
        r,
        widget.color ??
          (widget.hovered && !widget.disabled ? t?.hover : widget.selected ? t?.primary : t?.card) ??
          (widget.selected ? '#427563' : '#30434a'),
        7,
      );
      if (t) {
        ctx.lineWidth = widget.focused ? 2 : 1;
        ctx.strokeStyle = widget.focused ? t.title : widget.selected ? t.accent : t.line;
        ctx.stroke();
      }
      if (widget.icon) {
        const unit = Math.min(1, Math.min(r.width, r.height) / 32);
        ctx.translate(r.x + r.width / 2 - 12 * unit, r.y + r.height / 2 - 12 * unit);
        ctx.scale(unit, unit);
        ctx.strokeStyle = widget.iconColor ?? t?.title ?? '#fff';
        ctx.lineWidth = 1.9;
        ctx.lineJoin = ctx.lineCap = 'round';
        ctx.stroke(widget.icon);
      } else {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = widget.font ?? 'bold 14px system-ui';
        ctx.fillStyle = '#fff';
        ctx.fillText(widget.label, r.x + r.width / 2, r.y + r.height / 2, Math.max(1, r.width - 8));
      }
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
