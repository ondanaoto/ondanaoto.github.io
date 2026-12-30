export interface BubbleBox {
  left: number;
  width: number;
  tail: number;
}

export function placeBubble(
  center: number,
  viewport: number,
  {
    maxWidth,
    minWidth,
    margin,
  }: { maxWidth: number; minWidth: number; margin: number },
): BubbleBox {
  const room = Math.min(center, viewport - center) - margin;
  const width = Math.max(
    Math.min(maxWidth, 2 * room, viewport - 2 * margin),
    Math.min(minWidth, viewport - 2 * margin),
  );
  const left = Math.min(
    Math.max(center - width / 2, margin),
    viewport - margin - width,
  );
  return { left, width, tail: center - left };
}
