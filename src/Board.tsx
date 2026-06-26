import { useCallback, useRef } from 'react'
import VisionCardView, { BoardEmpty } from './VisionCard.tsx'
import type { VisionCard } from './store'

type BoardProps = {
  cards: VisionCard[]
  onMoveCard: (id: string, x: number, y: number) => void
  onRemoveCard: (id: string) => void
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

export default function Board({ cards, onMoveCard, onRemoveCard }: BoardProps) {
  const boardRef = useRef<HTMLDivElement>(null)

  const handleMove = useCallback(
    (id: string, clientX: number, clientY: number, offsetX: number, offsetY: number) => {
      const board = boardRef.current
      if (!board) return
      const rect = board.getBoundingClientRect()
      const x = clamp(clientX - rect.left - offsetX, 8, rect.width - 130)
      const y = clamp(clientY - rect.top - offsetY, 8, rect.height - 100)
      onMoveCard(id, x, y)
    },
    [onMoveCard],
  )

  return (
    <div ref={boardRef} className="board">
      {cards.length === 0 && <BoardEmpty />}
      {cards.map((card) => (
        <VisionCardView
          key={card.id}
          card={card}
          boardRef={boardRef}
          onMove={handleMove}
          onRemove={onRemoveCard}
        />
      ))}
    </div>
  )
}
