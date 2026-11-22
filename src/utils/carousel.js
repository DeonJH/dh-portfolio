/*
 * Which card in a horizontal scroll-snap row is in view. Cards share one
 * width and gap, so the index is the scroll offset divided by one card
 * "step", rounded to the nearest card and clamped to the valid range.
 */
export function getActiveIndex(scrollLeft, itemWidth, gap, count) {
    const step = itemWidth + gap;
    if (count <= 0 || !(step > 0)) return 0;
    const index = Math.round(scrollLeft / step);
    return Math.min(Math.max(index, 0), count - 1);
}
