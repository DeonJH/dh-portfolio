import { describe, it, expect } from 'vitest';
import { highlights, CATEGORIES } from './highlights.js';

/*
 * Guards the hand-edited Impact content so a typo can't break the layout:
 * every card needs the fields the component renders, and at most one card
 * may be featured (it spans two grid columns).
 */
describe('highlights content', () => {
    it('has between 1 and 6 entries', () => {
        expect(highlights.length).toBeGreaterThanOrEqual(1);
        expect(highlights.length).toBeLessThanOrEqual(6);
    });

    it('gives every entry a year, known category, headline and story', () => {
        highlights.forEach((h) => {
            expect(Number.isInteger(h.year)).toBe(true);
            expect(CATEGORIES).toContain(h.category);
            expect(h.headline.trim()).not.toBe('');
            expect(h.story.trim()).not.toBe('');
        });
    });

    it('uses unique headlines (they are the React keys)', () => {
        const headlines = highlights.map((h) => h.headline);
        expect(new Set(headlines).size).toBe(headlines.length);
    });

    it('features at most one entry', () => {
        expect(highlights.filter((h) => h.featured).length).toBeLessThanOrEqual(1);
    });

    it('keeps details to a title and at most 3 labelled points', () => {
        highlights
            .filter((h) => h.details)
            .forEach((h) => {
                expect(h.details.title.trim()).not.toBe('');
                expect(h.details.items.length).toBeGreaterThanOrEqual(1);
                expect(h.details.items.length).toBeLessThanOrEqual(3);
                h.details.items.forEach((item) => {
                    expect(item.label.trim()).not.toBe('');
                    expect(item.text.trim()).not.toBe('');
                });
            });
    });

    it('only links to https URLs', () => {
        highlights
            .filter((h) => h.link)
            .forEach((h) => expect(h.link).toMatch(/^https:\/\//));
    });
});
