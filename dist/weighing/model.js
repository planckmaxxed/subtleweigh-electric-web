// Illustrative mass fractions and times, independent of equipment ratings.
export const cycle = [
  [0, 0.9],
  [0.45, 0.16],
  [0.6, 0.9],
  [1, 0.24],
];
export function hopperWeight(time) {
  for (let i = 1; i < cycle.length; i++) {
    const [t, w] = cycle[i],
      [prev, start] = cycle[i - 1];
    if (time <= t) return start + ((w - start) * (time - prev)) / (t - prev);
  }
  return cycle.at(-1)[1];
}
// In the tapered part of the hopper the same mass change moves the level further.
// Lower half tapers to 1/4 width in the cutaway, upper half is straight.
export function fillHeight(fraction) {
  const area = fraction * 0.8125;
  return area >= 0.3125 ? area + 0.1875 : (Math.sqrt(0.0625 + 3 * area) - 0.25) / 1.5;
}
export const beltSpeed = (tonnesPerHour, kgPerMetre) => tonnesPerHour / (3.6 * kgPerMetre);
export const response = (start, target, seconds) => target + (start - target) * Math.exp(-seconds / 0.72);
