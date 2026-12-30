'use client';

import {
  ActionIcon,
  Anchor,
  Card,
  type CSSVariablesResolver,
  createTheme,
  defaultVariantColorsResolver,
  Loader,
  LoadingOverlay,
  Modal,
  mergeThemeOverrides,
  Paper,
  Switch,
  type VariantColorsResolver,
} from '@mantine/core';
import { DEFAULT_THEME_ID, THEME_PRESETS, type ThemeId } from '@/lib/theme/presets';

/**
 * Mantine puts white text on every filled element. Some presets have bright dark-mode accents, so
 * filled `signal`/`afterglow` elements take their text colour from a per-scheme variable instead.
 */
const variantColorResolver: VariantColorsResolver = (input) => {
  const resolved = defaultVariantColorsResolver(input);
  const color = input.color || input.theme.primaryColor;
  if (input.variant === 'filled' && (color === 'signal' || color === 'afterglow')) {
    return { ...resolved, color: `var(--mantine-color-${color}-contrast)` };
  }
  return resolved;
};

/** Everything the presets share. */
const baseTheme = createTheme({
  variantColorResolver,
  cursorType: 'pointer',
  primaryColor: 'signal',
  primaryShade: { light: 7, dark: 6 },
  defaultRadius: 'md',
  fontFamily: 'var(--font-body), system-ui, sans-serif',
  headings: {
    fontFamily: 'var(--font-display), var(--font-body), system-ui, sans-serif',
    fontWeight: '700',
    sizes: {
      h1: { fontSize: '2.25rem', lineHeight: '1.15' },
      h2: { fontSize: '1.625rem', lineHeight: '1.2' },
      h3: { fontSize: '1.25rem', lineHeight: '1.3' },
      h4: { fontSize: '1.0625rem', lineHeight: '1.35' },
    },
  },
  colors: {
    blue: [
      '#b3deff',
      '#99d3ff',
      '#80c8ff',
      '#66bcff',
      '#4db1ff',
      '#33a6ff',
      '#1a9bff',
      '#0090ff', // Theme color
      '#0082e6',
      '#0073cc',
    ],
    green: [
      '#b3efcb',
      '#99e9ba',
      '#80e4a9',
      '#66de98',
      '#4dd987',
      '#33d375',
      '#1ace64',
      '#00c853', // Theme color
      '#00b44b',
      '#00a042',
    ],
    orange: [
      '#ffd0b9',
      '#ffc0a2',
      '#ffb08b',
      '#ffa074',
      '#ff905d',
      '#ff8145',
      '#ff712e',
      '#ff6117', // Theme color
      '#e65715',
      '#cc4e12',
    ],
    red: [
      '#ffe5e1',
      '#ffc9c1',
      '#ffa597',
      '#fb8070',
      '#f2604d',
      '#e84a36',
      '#de3a28',
      '#d92d20', // Theme color
      '#bf2418',
      '#9f1d13',
    ],
  },
  components: {
    Card: Card.extend({ defaultProps: { radius: 'lg' } }),
    Paper: Paper.extend({ defaultProps: { radius: 'lg' } }),
    Modal: Modal.extend({ defaultProps: { radius: 'lg' } }),
    // Marks switches in the primary colour, whose thumb may need to contrast with it (globals.css)
    Switch: Switch.extend({
      classNames: (_theme, props): Record<string, string> => (props.color ? {} : { thumb: 'primary-switch-thumb' }),
    }),
    ActionIcon: ActionIcon.extend({
      defaultProps: { loaderProps: { type: 'dots' } },
    }),
    Loader: Loader.extend({
      defaultProps: { type: 'dots' },
    }),
    LoadingOverlay: LoadingOverlay.extend({
      defaultProps: { loaderProps: { type: 'dots' } },
    }),
  },
});

export function buildTheme(id: ThemeId) {
  const { signal, afterglow, dark } = THEME_PRESETS[id];
  return mergeThemeOverrides(baseTheme, {
    colors: { signal, afterglow, dark },
    // Silver screen's accent is close to the text colour, so links need an underline to stand out
    ...(id === 'silver' && { components: { Anchor: Anchor.extend({ defaultProps: { underline: 'always' } }) } }),
  });
}

export function buildCssVariables(id: ThemeId): CSSVariablesResolver {
  const preset = THEME_PRESETS[id];

  const schemeVariables = ({ contrast, logoAccent, logoDone, chartSecondary }: (typeof preset)['light']) => ({
    '--chart-secondary': chartSecondary ?? 'var(--mantine-color-afterglow-filled)',
    '--mantine-color-signal-contrast': contrast,
    '--mantine-color-afterglow-contrast': contrast,
    '--mantine-primary-color-contrast': contrast,
    '--logo-accent': logoAccent,
    '--logo-done': logoDone,
  });

  // Cards and heroes are dark artwork in both modes, where Silver screen's near-black
  // light-mode accent would disappear, so it keeps its dark-mode accent there
  const artworkVariables = (scheme: 'light' | 'dark') => {
    const useDark = scheme === 'dark' || id === 'silver';
    const darkHoverShade = id === DEFAULT_THEME_ID ? 7 : 5;
    return {
      '--artwork-accent': preset.signal[useDark ? 6 : 7],
      '--artwork-accent-hover': preset.signal[useDark ? darkHoverShade : 8],
      '--artwork-contrast': (useDark ? preset.darkScheme : preset.light).contrast,
    };
  };

  return () => ({
    variables: { '--scrim-rgb': preset.scrim },
    light: {
      ...schemeVariables(preset.light),
      ...artworkVariables('light'),
      '--mantine-color-body': preset.lightPage,
    },
    dark: {
      ...schemeVariables(preset.darkScheme),
      ...artworkVariables('dark'),
      // Mantine hovers with the next shade along, which in dark mode is the light-mode accent.
      // The newer presets need a lighter shade so their dark button text stays readable.
      ...(id !== DEFAULT_THEME_ID && {
        '--mantine-color-signal-filled-hover': 'var(--mantine-color-signal-5)',
        '--mantine-color-afterglow-filled-hover': 'var(--mantine-color-afterglow-5)',
      }),
    },
  });
}

export default buildTheme(DEFAULT_THEME_ID);
