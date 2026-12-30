import { THEME_PRESETS, type ThemeId } from './presets';
import { TV_PATH } from './tv-path';

/**
 * The logo's TV in the theme's accent, as a data URI. The light/dark choice follows the system
 * rather than the app's own switch, because the icon sits on the browser's tab bar.
 */
export function faviconHref(id: ThemeId) {
  const { light, darkScheme } = THEME_PRESETS[id];
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -11 225 225">' +
    `<style>path{fill:${light.logoAccent}}@media (prefers-color-scheme:dark){path{fill:${darkScheme.logoAccent}}}</style>` +
    `<path fill-rule="evenodd" d="${TV_PATH}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
