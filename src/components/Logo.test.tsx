import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/render';
import { Logo } from './Logo';

describe('Logo', () => {
  it('renders a logo coloured by the theme', () => {
    renderWithProviders(<Logo w={120} h={40} />);

    const logo = screen.getByRole('img', { name: 'watchrr logo' });
    const fills = Array.from(logo.querySelectorAll('path'), (path) => path.getAttribute('fill'));
    expect(fills).toEqual(['var(--logo-accent)', 'var(--mantine-color-bright)', 'var(--logo-done)']);
  });
});
