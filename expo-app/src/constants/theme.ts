import '@/global.css';

export const Colors = {
  light: {
    background: '#F8F5EF', // Warm paper
    surface: '#FFFFFF',
    secondarySurface: '#F2EFE8',
    text: '#1C2229',
    textSecondary: '#5A626E',
    border: '#E5DDD2',
    muted: '#7E8794',
    accent: '#5B7CFA',
    reflectionAccent: '#7868E6',
    success: '#3BB273',
    warning: '#F4B942',
    danger: '#D9534F', // Muted Red
  },
  dark: {
    background: '#0B0D10',
    surface: '#171A1D',
    secondarySurface: '#1F242B',
    text: '#F5F4EF',
    textSecondary: '#B4BBC5',
    border: '#2E3541', // Subtle dark border
    muted: '#7E8794',
    accent: '#5B7CFA',
    reflectionAccent: '#7868E6',
    success: '#3BB273',
    warning: '#F4B942',
    danger: '#D9534F',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Typography = {
  display: 32,
  heading: 24,
  subheading: 18,
  body: 16,
  caption: 14,
} as const;

export const Spacing = {
  half: 4,
  one: 8,
  two: 16,
  three: 24,  // Minimal horizontal spacing
  four: 32,
  five: 48,
  six: 64,
} as const;

export const Radii = {
  button: 14,
  input: 16,
  card: 20,
} as const;
