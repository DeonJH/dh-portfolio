import { describe, it, expect } from 'vitest';
import { getActiveIndex } from './carousel.js';

/*
 * getActiveIndex drives the mobile dot indicators in the Impact section.
 * Each card is 300px wide with a 16px gap, so one step is 316px.
 */
describe('getActiveIndex', () => {
    it('returns 0 at the start of the row', () => {
        expect(getActiveIndex(0, 300, 16, 5)).toBe(0);
    });

    it('rounds to the nearest card while mid-swipe', () => {
        expect(getActiveIndex(316, 300, 16, 5)).toBe(1);
        expect(getActiveIndex(316 * 2 - 100, 300, 16, 5)).toBe(2);
        expect(getActiveIndex(316 * 2 + 100, 300, 16, 5)).toBe(2);
    });

    it('reports the last card when scrolled to the end, even if it cannot be centred', () => {
        expect(getActiveIndex(316 * 4 - 50, 300, 16, 5)).toBe(4);
    });

    it('clamps out-of-range scroll positions (overscroll bounce)', () => {
        expect(getActiveIndex(-80, 300, 16, 5)).toBe(0);
        expect(getActiveIndex(99999, 300, 16, 5)).toBe(4);
    });

    it('returns 0 when there is nothing to measure', () => {
        expect(getActiveIndex(500, 0, 0, 5)).toBe(0);
        expect(getActiveIndex(500, 300, 16, 0)).toBe(0);
    });
});
