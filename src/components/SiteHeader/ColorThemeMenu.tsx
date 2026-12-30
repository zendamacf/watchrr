'use client';

import { ActionIcon, Box, Group, Menu, Text, UnstyledButton } from '@mantine/core';
import { Check, Palette } from 'lucide-react';
import { useThemePreset } from '@/components/theme/ThemeProvider';
import { parseThemeId, THEME_IDS, THEME_PRESETS } from '@/lib/theme/presets';

/** Picks the colour preset. An icon button in the header, or a labelled `row` in the mobile menu. */
export function ColorThemeMenu({ row = false, className }: { row?: boolean; className?: string }) {
  const { themeId, setThemeId } = useThemePreset();

  return (
    // Rendered in place so the dropdown stays above the mobile drawer
    <Menu position={row ? 'top-start' : 'bottom-end'} width={200} withinPortal={false} hideDetached={false}>
      <Menu.Target>
        {row ? (
          <UnstyledButton className={className}>
            <Group justify="space-between" w="100%">
              <Group gap="xs" component="span">
                <Palette size={18} aria-hidden />
                Theme
              </Group>
              <Text span size="sm" c="dimmed">
                {THEME_PRESETS[themeId].label}
              </Text>
            </Group>
          </UnstyledButton>
        ) : (
          <ActionIcon variant="subtle" color="gray" size="lg" aria-label="Theme" className={className}>
            <Palette size={18} aria-hidden />
          </ActionIcon>
        )}
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.RadioGroup value={themeId} onChange={(value) => setThemeId(parseThemeId(value))}>
          {THEME_IDS.map((id) => (
            <Menu.RadioItem key={id} value={id} checkIcon={<Check size={14} aria-hidden />}>
              <Group gap="xs" wrap="nowrap">
                <Box
                  w={16}
                  h={16}
                  style={{
                    borderRadius: '50%',
                    boxShadow: 'inset 0 0 0 1px var(--mantine-color-default-border)',
                    background: `linear-gradient(135deg, ${THEME_PRESETS[id].signal[6]} 50%, ${THEME_PRESETS[id].afterglow[6]} 50%)`,
                  }}
                  aria-hidden
                />
                {THEME_PRESETS[id].label}
              </Group>
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
      </Menu.Dropdown>
    </Menu>
  );
}
