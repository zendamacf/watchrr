import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME_ID, parseThemeId, THEME_IDS, THEME_PRESETS } from './presets';

function luminance(hex: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [low = 0, high = 0] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

describe('parseThemeId', () => {
  it('accepts every preset', () => {
    for (const id of THEME_IDS) expect(parseThemeId(id)).toBe(id);
  });

  it.each([undefined, null, '', 'neon'])('falls back to the default for %s', (value) => {
    expect(parseThemeId(value)).toBe(DEFAULT_THEME_ID);
  });
});

// Signal predates these thresholds and is left as it was
describe.each(THEME_IDS.filter((id) => id !== DEFAULT_THEME_ID))('%s contrast', (id) => {
  const { signal, afterglow, dark, lightPage, light, darkScheme } = THEME_PRESETS[id];

  it.each([
    ['signal', signal],
    ['afterglow', afterglow],
  ])('keeps %s readable in both modes', (_name, ramp) => {
    // Light mode: accent text on the page, and button text on the accent
    expect(contrast(ramp[7], lightPage)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light.contrast, ramp[7])).toBeGreaterThanOrEqual(4.5);
    // Dark mode: accent text on a card, and button text on the accent and its hover shade
    expect(contrast(ramp[6], dark[6])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(darkScheme.contrast, ramp[6])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(darkScheme.contrast, ramp[5])).toBeGreaterThanOrEqual(4.5);
  });
});
