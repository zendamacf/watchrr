/**
 * Colour presets. Every preset works in both light and dark mode, and reuses the same colour
 * names so components never need to know which one is active:
 * `signal` is the primary accent, `afterglow` marks watched/done, `dark` is the dark scheme surfaces.
 *
 * In the accent ramps, index 7 is used in light mode and index 6 in dark mode. In `dark`, index 7
 * is the page and index 6 is cards.
 */

export const THEME_IDS = ['signal', 'velvet', 'bluehour', 'phosphor', 'silver'] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const DEFAULT_THEME_ID: ThemeId = 'signal';

export const THEME_COOKIE = 'watchrr-theme';

export type Ramp = [string, string, string, string, string, string, string, string, string, string];

type SchemeColors = {
  /** Logo TV and underline. */
  logoAccent: string;
  logoDone: string;
  /** Text on filled `signal` and `afterglow` elements. */
  contrast: string;
  /** Second chart series, where `afterglow` is too close to `signal` to tell apart when stacked. */
  chartSecondary?: string;
};

export type ThemePreset = {
  label: string;
  signal: Ramp;
  afterglow: Ramp;
  dark: Ramp;
  lightPage: string;
  /** RGB triplet for the gradient that keeps text readable over artwork. */
  scrim: string;
  light: SchemeColors;
  darkScheme: SchemeColors;
};

export const THEME_PRESETS: Record<ThemeId, ThemePreset> = {
  signal: {
    label: 'Signal',
    signal: [
      '#ffe9ed',
      '#ffd0d9',
      '#ffa8b7',
      '#ff8097',
      '#ff627d',
      '#ff4d6d',
      '#f0405f',
      '#db3556',
      '#c02c4a',
      '#a02440',
    ],
    afterglow: [
      '#e3fbf7',
      '#c4f5ed',
      '#9cede0',
      '#74e3d3',
      '#52dac7',
      '#35d0ba',
      '#22a08e',
      '#1b8777',
      '#176f62',
      '#10574d',
    ],
    dark: [
      '#c9c5d6',
      '#aba6bd',
      '#8d87a3',
      '#716a89',
      '#4f4968',
      '#352f4b',
      '#211c31',
      '#15121f',
      '#100e18',
      '#0a0810',
    ],
    lightPage: '#f4f2f9',
    scrim: '14, 11, 22',
    light: { logoAccent: '#ff4d6d', logoDone: '#35d0ba', contrast: '#ffffff' },
    darkScheme: { logoAccent: '#ff4d6d', logoDone: '#35d0ba', contrast: '#ffffff' },
  },
  velvet: {
    label: 'Velvet',
    signal: [
      '#fdf4e0',
      '#f9e8c2',
      '#f3d898',
      '#eecb7c',
      '#eac06a',
      '#e7b85a',
      '#e3b04b',
      '#8c6100',
      '#6f4d00',
      '#553a00',
    ],
    afterglow: [
      '#e9f7ee',
      '#d3efdd',
      '#bce6cb',
      '#aadfbd',
      '#9dd9b4',
      '#92d4aa',
      '#86cfa0',
      '#3d7a55',
      '#316345',
      '#254c35',
    ],
    dark: [
      '#dccbd0',
      '#bfa9b0',
      '#a18990',
      '#826b72',
      '#5e454d',
      '#432c34',
      '#2b1a21',
      '#1c1015',
      '#150b0f',
      '#0e0709',
    ],
    lightPage: '#f8f1f2',
    scrim: '22, 10, 14',
    light: { logoAccent: '#8c6100', logoDone: '#3d7a55', contrast: '#ffffff' },
    darkScheme: { logoAccent: '#e3b04b', logoDone: '#86cfa0', contrast: '#1c1015' },
  },
  bluehour: {
    label: 'Blue hour',
    signal: [
      '#e7f3ff',
      '#cfe6ff',
      '#acd5ff',
      '#90c7ff',
      '#7abdff',
      '#6ab5ff',
      '#5aaeff',
      '#1668c7',
      '#1155a4',
      '#0c4180',
    ],
    afterglow: [
      '#e2f9f1',
      '#c5f2e3',
      '#a0ead2',
      '#83e3c4',
      '#6fdebb',
      '#5fdab3',
      '#4fd6a8',
      '#0f7a63',
      '#0c6351',
      '#094c3e',
    ],
    dark: [
      '#c3cde0',
      '#a3afc6',
      '#8592ac',
      '#687590',
      '#46536d',
      '#2b3850',
      '#172236',
      '#0d1524',
      '#09101c',
      '#050a13',
    ],
    lightPage: '#eff4fa',
    scrim: '8, 13, 24',
    light: { logoAccent: '#1668c7', logoDone: '#0f7a63', contrast: '#ffffff' },
    darkScheme: { logoAccent: '#5aaeff', logoDone: '#4fd6a8', contrast: '#0d1524' },
  },
  phosphor: {
    label: 'Phosphor',
    signal: [
      '#e8fcef',
      '#cff8dc',
      '#adf1c4',
      '#8ceaae',
      '#74e59c',
      '#60e28e',
      '#4ade80',
      '#187a3d',
      '#136332',
      '#0e4c26',
    ],
    afterglow: [
      '#e4f7fc',
      '#cbeff9',
      '#ace6f5',
      '#91def2',
      '#7dd9ef',
      '#6ed4ed',
      '#5fd0e8',
      '#0b7285',
      '#095d6c',
      '#074854',
    ],
    dark: [
      '#c5d6ca',
      '#a5b9ab',
      '#879d8e',
      '#697f70',
      '#465a4d',
      '#2c3d32',
      '#18221c',
      '#0e1511',
      '#0a100c',
      '#060a08',
    ],
    lightPage: '#f0f5f0',
    scrim: '8, 16, 11',
    light: { logoAccent: '#187a3d', logoDone: '#0b7285', contrast: '#ffffff' },
    darkScheme: { logoAccent: '#4ade80', logoDone: '#5fd0e8', contrast: '#0e1511' },
  },
  silver: {
    label: 'Silver screen',
    signal: [
      '#fafafb',
      '#e4e4e7',
      '#d9d9dd',
      '#f3f3f4',
      '#f1f1f3',
      '#fdfdfd',
      '#ececee',
      '#232326',
      '#18181a',
      '#0e0e10',
    ],
    afterglow: [
      '#eef4f8',
      '#dde9f1',
      '#c9dce9',
      '#bbd2e3',
      '#b0ccdf',
      '#a7c7dd',
      '#9ec1da',
      '#4a6f8a',
      '#3c5b72',
      '#2e4759',
    ],
    dark: [
      '#cdcdd1',
      '#adadb3',
      '#8f8f96',
      '#717178',
      '#4c4c52',
      '#343439',
      '#202023',
      '#131315',
      '#0e0e10',
      '#08080a',
    ],
    lightPage: '#f3f3f4',
    scrim: '10, 10, 12',
    light: { logoAccent: '#232326', logoDone: '#4a6f8a', contrast: '#ffffff' },
    darkScheme: { logoAccent: '#ececee', logoDone: '#9ec1da', contrast: '#131315', chartSecondary: '#5b87a8' },
  },
};

export function parseThemeId(value: string | null | undefined): ThemeId {
  return THEME_IDS.find((id) => id === value) ?? DEFAULT_THEME_ID;
}
