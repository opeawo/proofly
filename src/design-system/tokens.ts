export const colors = {
  primaryBlue: '#1B4FD8',
  deepNavy: '#0F2456',
  skyBlue: '#EBF2FF',
  iceWhite: '#F8FAFF',
  pureWhite: '#FFFFFF',
  accentBlue: '#3B82F6',
  successGreen: '#10B981',
  warningAmber: '#F59E0B',
  errorRed: '#EF4444',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  border: '#E2E8F0',
} as const

export const rankColors = {
  A: { bg: 'bg-primary-500', text: 'text-white', label: 'Elite' },
  B: { bg: 'bg-accent', text: 'text-white', label: 'Advanced' },
  C: { bg: 'bg-success', text: 'text-white', label: 'Standard' },
  D: { bg: 'bg-text-secondary', text: 'text-white', label: 'Helper' },
} as const

export type Rank = keyof typeof rankColors
