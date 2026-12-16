// Treat continuous momentum as one gesture. A pause or an intentional
// reversal starts a new one. Callers may also suppress input during a move.
export class GestureGate {
  constructor({threshold = 36, quiet = 220} = {}) {
    this.threshold = threshold;
    this.quiet = quiet;
    this.reset();
  }
  reset() {
    this.last = -Infinity;
    this.total = 0;
    this.consumed = false;
  }
  input(delta, now, moving) {
    if (!moving && (now - this.last > this.quiet || delta * this.total < 0)) {
      this.total = 0;
      this.consumed = false;
    }
    this.last = now;
    if (moving) this.consumed = true;
    if (this.consumed || !delta) return 0;
    if (Math.sign(delta) !== Math.sign(this.total)) this.total = 0;
    this.total += delta;
    if (Math.abs(this.total) < this.threshold) return 0;
    this.consumed = true;
    return Math.sign(this.total);
  }
}

export function nextStop(stops, position, direction) {
  // Use the actual scroll position, so dragging the scrollbar and tabbing to
  // a link never leaves a stale internal chapter index behind.
  return direction > 0
    ? stops.find(stop => stop.y > position + 3) || stops.at(-1)
    : stops.findLast(stop => stop.y < position - 3) || stops[0];
}

export function chapterPositions(top, bottom, readingTop, viewportHeight) {
  const start = Math.max(0, top - readingTop);
  const end = Math.max(start, bottom - viewportHeight);
  // Small screens / enlarged text get extra stops with overlapping content;
  // nothing is clipped or skipped to force a chapter into one screen.
  const stride = Math.max(120, (viewportHeight - readingTop) * .82);
  const positions = [start];
  for (let y = start + stride; y < end - 3; y += stride) positions.push(y);
  if (end > start + 3) positions.push(end);
  return positions;
}

export const easeStep = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
