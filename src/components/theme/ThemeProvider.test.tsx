import { Button } from '@mantine/core';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { ColorThemeMenu } from '@/components/SiteHeader/ColorThemeMenu';
import { THEME_COOKIE } from '@/lib/theme/presets';
import { ThemeProvider } from './ThemeProvider';

const cssVariables = () => Array.from(document.querySelectorAll('style'), (style) => style.textContent).join('');

describe('ThemeProvider', () => {
  afterEach(() => {
    // biome-ignore lint/suspicious/noDocumentCookie: clearing the cookie the provider set
    document.cookie = `${THEME_COOKIE}=; Path=/; Max-Age=0`;
  });

  it('applies the initial theme', () => {
    render(<ThemeProvider initialThemeId="velvet">content</ThemeProvider>);

    expect(cssVariables()).toContain('--mantine-color-signal-7: #8c6100');
    expect(cssVariables()).toContain('--mantine-color-body: #f8f1f2');
  });

  it('draws the favicon in the theme colours', () => {
    render(<ThemeProvider initialThemeId="velvet">content</ThemeProvider>);

    const icon = document.querySelector('link[rel="icon"]');
    const svg = decodeURIComponent(icon?.getAttribute('href') ?? '');
    expect(svg).toContain('path{fill:#8c6100}');
    expect(svg).toContain('(prefers-color-scheme:dark){path{fill:#e3b04b}}');
  });

  it('switches theme from the menu and remembers it in a cookie', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider initialThemeId="signal">
        <ColorThemeMenu />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Theme' }));
    expect(await screen.findByRole('menuitemradio', { name: 'Signal' })).toBeChecked();
    await user.click(screen.getByRole('menuitemradio', { name: 'Blue hour' }));

    await waitFor(() => expect(cssVariables()).toContain('--mantine-color-signal-7: #1668c7'));
    expect(document.cookie).toContain(`${THEME_COOKIE}=bluehour`);
    const icon = document.querySelector('link[rel="icon"]');
    expect(decodeURIComponent(icon?.getAttribute('href') ?? '')).toContain('path{fill:#1668c7}');
  });

  it('names the current theme on the mobile menu row', () => {
    render(
      <ThemeProvider initialThemeId="phosphor">
        <ColorThemeMenu row />
      </ThemeProvider>,
    );

    expect(screen.getByRole('button', { name: /Theme\s*Phosphor/ })).toBeInTheDocument();
  });

  it('takes filled button text from the per-scheme contrast colour', () => {
    render(
      <ThemeProvider initialThemeId="silver">
        <Button>Primary</Button>
        <Button color="afterglow">Watched</Button>
        <Button color="red">Delete</Button>
      </ThemeProvider>,
    );

    const textColor = (name: string) => screen.getByRole('button', { name }).style.getPropertyValue('--button-color');
    expect(textColor('Primary')).toBe('var(--mantine-color-signal-contrast)');
    expect(textColor('Watched')).toBe('var(--mantine-color-afterglow-contrast)');
    expect(textColor('Delete')).toBe('var(--mantine-color-white)');
  });
});
