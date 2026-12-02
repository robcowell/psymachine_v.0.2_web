/**
 * Seeded RNG utilities shared across generators.
 */

function randomPercent(percent, rng) {
  if (percent >= 100) return true;
  if (percent <= 0) return false;
  return (rng() * 100 | 0) + 1 <= percent;
}

function seededRandom(seed) {
  // the seed as unsigned 32 bits: deriveSeed's seeds reach 2^32, and read as int32 half of them were negative, which
  // fell back to the clock. Math.imul below reads s as int32 either way, so seeds under 2^31 give the same numbers
  let s = seed >>> 0;
  if (!s) s = (Date.now() & 0x7fffffff);
  return function () {
    s = Math.imul(48271, s) >>> 0;
    return (s & 0x7fffffff) / 0x7fffffff;
  };
}

/** Derive a child seed from a parent seed and a string label. */
function deriveSeed(parentSeed, label) {
  let h = Math.imul(parentSeed, 1) || 0;
  for (let i = 0; i < label.length; i++) {
    h = Math.imul(31, h) + label.charCodeAt(i) | 0;
  }
  return h >>> 0;
}

module.exports = { randomPercent, seededRandom, deriveSeed };
