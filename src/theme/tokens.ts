export type Scheme = 'light';

export type Palette = {
  paper: string;
  surface: string;
  surface2: string;
  surface3: string;
  surfaceGlass: string;
  glassFill: string;
  glassFillStrong: string;
  glassBorder: string;
  glassHighlight: string;
  ink: string;
  inkSoft: string;
  muted: string;
  line: string;
  warm: string;
  warmInk: string;
  control: string;
  controlInk: string;
  clay: string;
  accent: string;
  accentGlow: string;
  accentOn: string;
  cobalt: string;
  violet: string;
  rose: string;
  amber: string;
  danger: string;
  mango: string;
  sky: string;
  leaf: string;
  pillHighlight: string;
  pillHighlightInk: string;
  dockDark: string;
};

/**
 * Light-mode-only editorial palette inspired by clean story discovery UI:
 * crisp porcelain background, pure white elevated cards, and vivid royal indigo accent.
 */
export const lightPalette: Palette = {
  paper: '#F8F9FC',
  surface: '#FFFFFF',
  surface2: '#EFF1F7',
  surface3: '#E2E6F2',
  surfaceGlass: 'rgba(255, 255, 255, 0.92)',
  glassFill: 'rgba(255, 255, 255, 0.88)',
  glassFillStrong: 'rgba(255, 255, 255, 0.97)',
  glassBorder: '#E5E9F4',
  glassHighlight: '#FFFFFF',
  ink: '#141624',
  inkSoft: '#2E3348',
  muted: '#6B728A',
  line: '#E6E9F2',
  warm: '#F3F2FE',
  warmInk: '#1A1C2E',
  control: '#EFF1F7',
  controlInk: '#141624',
  clay: '#5246E5',
  accent: '#5246E5',
  accentGlow: 'rgba(82, 70, 229, 0.12)',
  accentOn: '#FFFFFF',
  cobalt: '#3730A3',
  violet: '#6D5DF5',
  rose: '#E11D48',
  amber: '#F59E0B',
  danger: '#DC2626',
  mango: 'rgba(245, 158, 11, 0.16)',
  sky: '#6366F1',
  leaf: '#16A34A',
  pillHighlight: '#5246E5',
  pillHighlightInk: '#FFFFFF',
  dockDark: '#1E2035',
};

export const palettes: Record<Scheme, Palette> = {
  light: lightPalette,
};

export function cssVariablesFor(_scheme: Scheme = 'light') {
  const p = lightPalette;

  return {
    '--color-paper': p.paper,
    '--color-surface': p.surface,
    '--color-surface-2': p.surface2,
    '--color-surface-3': p.surface3,
    '--color-ink': p.ink,
    '--color-ink-soft': p.inkSoft,
    '--color-muted': p.muted,
    '--color-line': p.line,
    '--color-warm': p.warm,
    '--color-warm-ink': p.warmInk,
    '--color-control': p.control,
    '--color-control-ink': p.controlInk,
    '--color-clay': p.clay,
    '--color-accent': p.accent,
    '--color-accent-on': p.accentOn,
    '--color-danger': p.danger,
  } satisfies Record<`--${string}`, string>;
}
