// ── Theme Design Tokens (Dual-Theme: Dark & Light) ───────────────────

export type ThemeMode = 'dark' | 'light';

export interface ThemeColors {
  bgBase: string;
  bgSurface: string;
  bgElevated: string;
  bgHover: string;
  bgActive: string;
  border: string;
  borderLight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentGreen: string;
  accentGreenHover: string;
  accentGreenGlow: string;
  accentBlue: string;
  accentPurple: string;
  accentOrange: string;
  accentRed: string;
  gridLine: string;
  tooltipBg: string;
}

export const THEME_COLORS: Record<ThemeMode, ThemeColors> = {
  dark: {
    bgBase: '#050912',
    bgSurface: '#0b111c',
    bgElevated: '#111927',
    bgHover: '#16243c',
    bgActive: '#1c2d4a',
    border: '#1c283c',
    borderLight: '#23324a',
    textPrimary: '#f6f7f7',
    textSecondary: '#a6aba3',
    textMuted: '#616b7c',
    accentGreen: '#39a841',
    accentGreenHover: '#42c14b',
    accentGreenGlow: 'rgba(57, 168, 65, 0.15)',
    accentBlue: '#3b82f6',
    accentPurple: '#864d7a',
    accentOrange: '#f99930',
    accentRed: '#ef4444',
    gridLine: '#1c283c',
    tooltipBg: '#111927',
  },
  light: {
    bgBase: '#f5f7f4',
    bgSurface: '#ffffff',
    bgElevated: '#eef2ee',
    bgHover: '#e4eae4',
    bgActive: '#d6dfd6',
    border: '#dde3dd',
    borderLight: '#cbd4cb',
    textPrimary: '#111827',
    textSecondary: '#667085',
    textMuted: '#9ca3af',
    accentGreen: '#2f8f38',
    accentGreenHover: '#25732c',
    accentGreenGlow: 'rgba(47, 143, 56, 0.12)',
    accentBlue: '#2563eb',
    accentPurple: '#7c3aed',
    accentOrange: '#ea580c',
    accentRed: '#dc2626',
    gridLine: '#e5e7eb',
    tooltipBg: '#ffffff',
  },
};

/**
 * Returns Recharts styling props based on current theme mode.
 */
export function getChartTheme(theme: ThemeMode) {
  const colors = THEME_COLORS[theme];
  return {
    grid: {
      stroke: colors.gridLine,
      strokeDasharray: '3 3',
    },
    xAxis: {
      stroke: colors.textMuted,
      fontSize: 11,
      tickLine: false,
      axisLine: false,
    },
    yAxis: {
      stroke: colors.textMuted,
      fontSize: 11,
      tickLine: false,
      axisLine: false,
    },
    tooltip: {
      contentStyle: {
        backgroundColor: colors.tooltipBg,
        border: `1px solid ${colors.borderLight}`,
        borderRadius: '10px',
        boxShadow: theme === 'dark' ? '0 12px 36px rgba(0,0,0,0.6)' : '0 8px 24px rgba(0,0,0,0.08)',
        color: colors.textPrimary,
        fontSize: '0.8125rem',
      },
      labelStyle: {
        fontWeight: 600,
        color: colors.textPrimary,
        marginBottom: 4,
      },
      cursor: {
        fill: colors.bgHover,
      },
    },
    primaryColor: colors.accentGreen,
    secondaryColor: colors.accentBlue,
    tertiaryColor: colors.accentPurple,
  };
}
