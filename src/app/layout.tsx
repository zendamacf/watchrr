import '@mantine/core/styles.css';

import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import { cookies } from 'next/headers';
import type { ReactNode } from 'react';
import { UmamiAnalytics } from '@/components/analytics/UmamiAnalytics';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { parseThemeId, THEME_COOKIE } from '@/lib/theme/presets';
import './globals.css';

const bodyFont = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'watchrr',
  authors: {
    name: 'Zach Lang',
    url: 'https://github.com/zendamacf/',
  },
  icons: {
    // ThemeProvider adds a themed SVG icon; declaring a size here lets browsers prefer that one
    icon: { url: '/favicon.ico', sizes: '32x32' },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const DEFAULT_COLOR_THEME = 'auto';

export default async function RootLayout({ children }: { children: ReactNode }) {
  const themeId = parseThemeId((await cookies()).get(THEME_COOKIE)?.value);

  return (
    <html lang="en" {...mantineHtmlProps} className={`${bodyFont.variable} ${displayFont.variable}`}>
      <head>
        <ColorSchemeScript defaultColorScheme={DEFAULT_COLOR_THEME} />
      </head>
      <body>
        <UmamiAnalytics />
        <ThemeProvider initialThemeId={themeId} defaultColorScheme={DEFAULT_COLOR_THEME}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
