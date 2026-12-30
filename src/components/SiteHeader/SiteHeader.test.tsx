import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { routes } from '@/lib/routes';
import { mockPagedResponse, stubFetch } from '@/test/fetch';
import { renderWithProviders } from '@/test/render';
import { SiteHeader } from './SiteHeader';

const mockPathname = vi.fn(() => routes.episodes);

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname(),
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
}));

const happyDOM = () =>
  (window as unknown as { happyDOM: { setViewport(size: { width: number; height: number }): void } }).happyDOM;

describe('SiteHeader', () => {
  afterEach(() => {
    happyDOM().setViewport({ width: 1024, height: 768 });
  });

  beforeEach(() => {
    mockPathname.mockReturnValue(routes.episodes);
    stubFetch(mockPagedResponse([]));
  });

  it('renders primary navigation links', async () => {
    renderWithProviders(<SiteHeader />);

    await waitFor(() => {
      expect(screen.getAllByRole('link', { name: 'Episodes' }).length).toBeGreaterThan(0);
    });
    expect(screen.getAllByRole('link', { name: 'Shows' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: 'Movies' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: 'Discover' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: 'Stats' }).length).toBeGreaterThan(0);
  });

  it('marks the active route in navigation', async () => {
    renderWithProviders(<SiteHeader />);

    await waitFor(() => {
      const episodeLinks = screen.getAllByRole('link', { name: 'Episodes' });
      expect(episodeLinks.some((link) => link.className.includes('active'))).toBe(true);
    });
  });

  it('offers the theme picker in the header', () => {
    renderWithProviders(<SiteHeader />);

    expect(screen.getByRole('button', { name: 'Theme' })).toBeInTheDocument();
  });

  it('navigates from the mobile menu and closes it', async () => {
    // The menu button only exists below the `sm` breakpoint
    happyDOM().setViewport({ width: 375, height: 812 });
    const user = userEvent.setup();
    renderWithProviders(<SiteHeader />);
    expect(screen.queryByRole('navigation', { name: 'Primary mobile' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Menu' }));
    const menu = await screen.findByRole('navigation', { name: 'Primary mobile' });
    expect(within(menu).getByRole('link', { name: 'Episodes' })).toHaveAttribute('aria-current', 'page');

    await user.click(within(menu).getByRole('link', { name: 'Shows' }));
    await waitFor(() => {
      expect(screen.queryByRole('navigation', { name: 'Primary mobile' })).not.toBeInTheDocument();
    });
  });
});
