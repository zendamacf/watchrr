'use client';

import { type MantineColorScheme, MantineProvider } from '@mantine/core';
import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { buildCssVariables, buildTheme } from '@/app/theme';
import { faviconHref } from '@/lib/theme/favicon';
import { DEFAULT_THEME_ID, THEME_COOKIE, type ThemeId } from '@/lib/theme/presets';

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

const ThemeContext = createContext<{ themeId: ThemeId; setThemeId: (id: ThemeId) => void }>({
  themeId: DEFAULT_THEME_ID,
  setThemeId: () => {},
});

export const useThemePreset = () => useContext(ThemeContext);

export function ThemeProvider({
  initialThemeId,
  defaultColorScheme,
  children,
}: {
  initialThemeId: ThemeId;
  defaultColorScheme?: MantineColorScheme;
  children: ReactNode;
}) {
  const [themeId, setThemeIdState] = useState(initialThemeId);

  const setThemeId = useCallback((id: ThemeId) => {
    setThemeIdState(id);
    // A cookie, not localStorage, so the server can render the right colours on first paint
    // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API isn't available in all supported browsers
    document.cookie = `${THEME_COOKIE}=${id}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
  }, []);

  const theme = useMemo(() => buildTheme(themeId), [themeId]);
  const cssVariablesResolver = useMemo(() => buildCssVariables(themeId), [themeId]);
  const value = useMemo(() => ({ themeId, setThemeId }), [themeId, setThemeId]);

  return (
    <ThemeContext.Provider value={value}>
      {/* React moves this into <head>. Browsers without SVG favicons use favicon.ico from the metadata. */}
      <link rel="icon" type="image/svg+xml" href={faviconHref(themeId)} />
      <MantineProvider
        theme={theme}
        cssVariablesResolver={cssVariablesResolver}
        defaultColorScheme={defaultColorScheme}
      >
        {children}
      </MantineProvider>
    </ThemeContext.Provider>
  );
}
