import { describe, expect, it } from 'vitest';
import { coinLabel, formatNumber, streakLabel, toDate, toPercent, xpLabel } from '../src';

describe('helpers', () => {
  it('clamps percentages and survives bad input', () => {
    expect(toPercent(50, 200)).toBe(25);
    expect(toPercent(500, 100)).toBe(100);
    expect(toPercent(-5)).toBe(0);
    expect(toPercent(5, 0)).toBe(0);
    expect(toPercent(Number.NaN)).toBe(0);
  });

  it('formats numbers', () => {
    expect(formatNumber(12500, { locale: 'en-US', compact: true })).toBe('12.5K');
    expect(formatNumber(15, { locale: 'en-US', signed: true })).toBe('+15');
    expect(formatNumber(0, { locale: 'en-US', signed: true })).toBe('0');
  });

  it('builds accessible labels', () => {
    expect(xpLabel({ current: 120, max: 400, level: 4 })).toBe('Level 4: 120 of 400 XP');
    expect(streakLabel(1)).toBe('1-day streak');
    expect(streakLabel(12, true)).toBe('12-day streak, at risk: log activity today to keep it');
    expect(coinLabel(1)).toBe('1 coin');
    expect(coinLabel(1500, undefined, 'en-US')).toBe('1,500 coins');
  });

  it('parses dates', () => {
    expect(toDate('2026-01-02T00:00:00Z')?.toISOString()).toBe('2026-01-02T00:00:00.000Z');
    expect(toDate('nope')).toBeUndefined();
    expect(toDate()).toBeUndefined();
  });
});
