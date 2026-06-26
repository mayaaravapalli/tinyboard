import type { ColorId } from './themes'

const KEY = 'tinyboard'

export type VisionCard = {
  id: string
  text: string
  emoji: string
  color: ColorId
  imageUrl: string
  x: number
  y: number
  rotation: number
}

export type AppData = {
  title: string
  cards: VisionCard[]
}

const defaultData = (): AppData => ({
  title: 'my vision board',
  cards: [],
})

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultData()
    const parsed = JSON.parse(raw) as Partial<AppData>
    return {
      title: parsed.title?.trim() || defaultData().title,
      cards: Array.isArray(parsed.cards) ? parsed.cards.slice(0, 24) : [],
    }
  } catch {
    return defaultData()
  }
}

function save(data: AppData) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function persist(data: AppData): AppData {
  save(data)
  return data
}

export function addCard(data: AppData, card: VisionCard): AppData {
  const next = { ...data, cards: [card, ...data.cards].slice(0, 24) }
  save(next)
  return next
}

export function updateCard(data: AppData, id: string, patch: Partial<VisionCard>): AppData {
  const next = {
    ...data,
    cards: data.cards.map((c) => (c.id === id ? { ...c, ...patch } : c)),
  }
  save(next)
  return next
}

export function removeCard(data: AppData, id: string): AppData {
  const next = { ...data, cards: data.cards.filter((c) => c.id !== id) }
  save(next)
  return next
}

export function setTitle(data: AppData, title: string): AppData {
  const next = { ...data, title: title.trim() || defaultData().title }
  save(next)
  return next
}

export function resetBoard() {
  save(defaultData())
}
