export const theme = {
  bg: '#0a0608',
  bg2: '#130a0e',
  rose: '#f43f5e',
  amber: '#fb923c',
  pink: '#ec4899',
  text: '#f1e8ea',
  textMuted: '#9c8089',
  gradient: 'linear-gradient(135deg, #f43f5e, #fb923c)',
  gradientAlt: 'linear-gradient(135deg, #ec4899, #f43f5e)',
  card: '#1a0d12',
  border: 'rgba(244,63,94,0.18)',
} as const;

export type Theme = typeof theme;
