'use client';

import { Burger, Divider, Drawer, Group, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classNames from 'classnames';
import { BarChart3, CalendarDays, Compass, Film, LogOut, Tv } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { SignOutButton } from '@/components/auth/SignOutButton';
import { routes } from '@/lib/routes';
import { Logo } from '../Logo';
import { AppFooter } from './AppFooter';
import { ColorThemeMenu } from './ColorThemeMenu';
import { isActiveRoute } from './isActiveRoute';
import classes from './SiteHeader.module.css';
import { SnoozedIndicator } from './SnoozedIndicator';
import { ThemeMenuItem } from './ThemeMenuItem';
import { ThemeToggle } from './ThemeToggle';

const links: { label: string; href: string; icon: ReactNode }[] = [
  { label: 'Episodes', href: routes.episodes, icon: <CalendarDays size={18} aria-hidden /> },
  { label: 'Shows', href: routes.shows, icon: <Tv size={18} aria-hidden /> },
  { label: 'Movies', href: routes.movies, icon: <Film size={18} aria-hidden /> },
  { label: 'Discover', href: routes.discover, icon: <Compass size={18} aria-hidden /> },
  { label: 'Stats', href: routes.stats, icon: <BarChart3 size={18} aria-hidden /> },
];

export function SiteHeader() {
  const [drawerOpened, { toggle, close }] = useDisclosure(false);

  return (
    <>
      <MainNav drawerOpened={drawerOpened} toggleDrawer={toggle} />
      <MobileMenu drawerOpened={drawerOpened} closeDrawer={close} />
    </>
  );
}

function MainNav({ drawerOpened, toggleDrawer }: { drawerOpened: boolean; toggleDrawer: () => void }) {
  const pathname = usePathname();

  return (
    <header className={classes.header}>
      <Group justify="space-between" h="100%">
        <Link href={routes.home}>
          <Logo w={160} />
        </Link>

        <Group h="100%" gap={0} visibleFrom="sm" component="nav" aria-label="Primary">
          {links.map((link) => (
            <Link
              href={link.href}
              className={classNames(classes.link, {
                [classes.active_link!]: isActiveRoute(pathname, link.href),
              })}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </Group>

        <Group h="100%" visibleFrom="sm">
          <SnoozedIndicator />
          <ColorThemeMenu />
          <ThemeToggle />
          <SignOutButton className={classes.link} />
        </Group>

        <Group h="100%" gap="xs" hiddenFrom="sm">
          <SnoozedIndicator />
          <Burger opened={drawerOpened} onClick={toggleDrawer} aria-label="Menu" />
        </Group>
      </Group>
    </header>
  );
}

/** Page navigation and account actions on mobile. */
function MobileMenu({ drawerOpened, closeDrawer }: { drawerOpened: boolean; closeDrawer: () => void }) {
  const pathname = usePathname();

  return (
    <Drawer
      opened={drawerOpened}
      onClose={closeDrawer}
      position="right"
      size="xs"
      padding="md"
      title={<Logo w={140} />}
      classNames={{ content: classes.drawerContent, body: classes.drawerBody }}
      hiddenFrom="sm"
      zIndex={1000000}
    >
      <Stack gap={4} component="nav" aria-label="Primary mobile">
        {links.map((link) => {
          const active = isActiveRoute(pathname, link.href);
          return (
            <Link
              href={link.href}
              key={link.href}
              onClick={closeDrawer}
              aria-current={active ? 'page' : undefined}
              className={classNames(classes.link, classes.drawerRow, { [classes.active_link!]: active })}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </Stack>
      <Divider my="sm" />
      <Stack gap={4}>
        <ColorThemeMenu row className={classNames(classes.link, classes.drawerRow)} />
        <ThemeMenuItem className={classNames(classes.link, classes.drawerRow)} />
        <SignOutButton
          className={classNames(classes.link, classes.drawerRow)}
          icon={<LogOut size={18} aria-hidden />}
          onSignedOut={closeDrawer}
        />
      </Stack>
      <AppFooter className={classes.drawerFooter} />
    </Drawer>
  );
}
