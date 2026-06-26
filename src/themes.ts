export const CARD_COLORS = [
  { id: 'sun', bg: '#fff4a8', label: 'sun' },
  { id: 'bloom', bg: '#f5d0e8', label: 'bloom' },
  { id: 'sky', bg: '#c8d8f0', label: 'sky' },
  { id: 'mint', bg: '#b8f0d8', label: 'mint' },
  { id: 'peach', bg: '#ffd4b8', label: 'peach' },
  { id: 'lavender', bg: '#d8c8f0', label: 'haze' },
] as const

export type ColorId = (typeof CARD_COLORS)[number]['id']

export const EMOJIS = ['✨', '🌸', '🏡', '💼', '✈️', '💪', '🎨', '💰', '🧘', '❤️', '🌱', '⭐']

export function colorBg(id: ColorId): string {
  return CARD_COLORS.find((c) => c.id === id)?.bg ?? CARD_COLORS[0].bg
}

export function randomSpot(): { x: number; y: number } {
  return {
    x: 24 + Math.random() * 180,
    y: 24 + Math.random() * 200,
  }
}

export function newId(): string {
  return crypto.randomUUID()
}
