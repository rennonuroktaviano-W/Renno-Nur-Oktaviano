/** Titik dan arah hadap pada lintasan, dengan `progress` dari 0 sampai 1. */
export function locate(path: SVGPathElement, progress: number) {
  const length = path.getTotalLength();
  const at = Math.min(1, Math.max(0, progress)) * length;
  const { x, y } = path.getPointAtLength(at);
  const before = path.getPointAtLength(Math.max(0, at - 2));
  const after = path.getPointAtLength(Math.min(length, at + 2));
  const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;
  return { x, y, angle };
}

/** Putaran penuh ke atas dari titik (x, y), lalu kembali ke titik yang sama. */
export function loop(x: number, y: number, radius: number) {
  const top = y - radius * 2;
  return `A${radius} ${radius} 0 0 0 ${x} ${top}A${radius} ${radius} 0 0 0 ${x} ${y}`;
}
