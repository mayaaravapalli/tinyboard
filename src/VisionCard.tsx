import { useEffect, useRef, useState, type RefObject } from 'react'
import { colorBg } from './themes'
import type { VisionCard } from './store'

type VisionCardViewProps = {
  card: VisionCard
  boardRef: RefObject<HTMLDivElement | null>
  onMove: (id: string, clientX: number, clientY: number, offsetX: number, offsetY: number) => void
  onRemove: (id: string) => void
}

function CardImage({ url }: { url: string }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [url])

  if (failed) return null

  return (
    <div className="card-image-wrap">
      <img
        src={url}
        alt=""
        className="card-image"
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

export default function VisionCardView({ card, boardRef, onMove, onRemove }: VisionCardViewProps) {
  const dragging = useRef(false)
  const offset = useRef({ x: 0, y: 0 })

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    const board = boardRef.current
    if (!board) return
    const rect = board.getBoundingClientRect()
    offset.current = {
      x: e.clientX - rect.left - card.x,
      y: e.clientY - rect.top - card.y,
    }
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragging.current) return
    onMove(card.id, e.clientX, e.clientY, offset.current.x, offset.current.y)
  }

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    dragging.current = false
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const hasImage = card.imageUrl.trim().length > 0

  return (
    <article
      className="vision-card"
      style={{
        transform: `translate(${card.x}px, ${card.y}px) rotate(${card.rotation}deg)`,
        background: colorBg(card.color),
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <button
        type="button"
        className="card-remove"
        onClick={() => onRemove(card.id)}
        aria-label="remove card"
      >
        ×
      </button>

      <div className="card-pin" aria-hidden />

      {hasImage && <CardImage url={card.imageUrl.trim()} />}

      <span className="card-emoji" aria-hidden>
        {card.emoji}
      </span>
      <p className="card-text">{card.text}</p>
    </article>
  )
}

export function BoardEmpty() {
  return (
    <div className="board-empty">
      <p className="board-empty-icon" aria-hidden>
        📌
      </p>
      <p>your board is empty</p>
      <p className="board-empty-hint">add a dream below and pin it here</p>
    </div>
  )
}
