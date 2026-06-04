export const BQ_IMAGES = Array.from({ length: 10 }, (_, i) => `/bouquet/bouquet-${i}.png`);

/** 0 = empty wrap, 1–9 = flowers added (capped at 9). */
export function bouquetImageIndex(flowerCount) {
  return Math.min(Math.max(flowerCount, 0), 9);
}
