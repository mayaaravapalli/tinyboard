import { useEffect, useState } from 'react'
import Board from './Board.tsx'
import {
  CARD_COLORS,
  EMOJIS,
  newId,
  randomSpot,
  type ColorId,
} from './themes'
import { imageUrlHint } from './imageUrl'
import {
  addCard,
  loadData,
  removeCard,
  resetBoard,
  setTitle,
  updateCard,
  type AppData,
  type VisionCard,
} from './store'

const MAX_TEXT = 120

function ImagePreview({ url }: { url: string }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [url])

  return (
    <div className={`image-preview${failed ? ' is-failed' : ''}`}>
      {failed ? (
        <p className="image-preview-fail">Couldn&apos;t load this image — try a direct link.</p>
      ) : (
        <img
          src={url}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

function clearBoard(): AppData {
  resetBoard()
  return loadData()
}

export default function App() {
  const [data, setData] = useState<AppData>(() => loadData())
  const [text, setText] = useState('')
  const [emoji, setEmoji] = useState(EMOJIS[0]!)
  const [color, setColor] = useState<ColorId>('bloom')
  const [imageUrl, setImageUrl] = useState('')
  const [showForm, setShowForm] = useState(true)
  const imageHint = imageUrlHint(imageUrl)

  const pinCard = () => {
    const trimmed = text.trim()
    if (!trimmed) return

    const spot = randomSpot()
    const card: VisionCard = {
      id: newId(),
      text: trimmed,
      emoji,
      color,
      imageUrl: imageUrl.trim(),
      x: spot.x,
      y: spot.y,
      rotation: -4 + Math.random() * 8,
    }

    setData((d) => addCard(d, card))
    setText('')
    setImageUrl('')
  }

  const handleMove = (id: string, x: number, y: number) => {
    setData((d) => updateCard(d, id, { x, y }))
  }

  return (
    <div className="app">
      <div className="shell-card">
        <header className="app-header">
          <div className="title-lockup">
            <span className="spark-mark" aria-hidden>
              📌
            </span>
            <div>
              <p className="eyebrow">personal vision board</p>
              <h1 className="brand-title">tiny board</h1>
            </div>
          </div>
          {data.cards.length > 0 && (
            <p className="stat-pill">
              <span className="eyebrow">pinned</span>
              <strong>{data.cards.length}</strong>
            </p>
          )}
        </header>

        <main className="main">
          <label className="board-title-field">
            <span className="eyebrow">board name</span>
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData((d) => setTitle(d, e.target.value))}
              maxLength={40}
            />
          </label>

          <Board
            cards={data.cards}
            onMoveCard={handleMove}
            onRemoveCard={(id) => setData((d) => removeCard(d, id))}
          />

          <section className="add-section">
            <button
              type="button"
              className="section-toggle"
              onClick={() => setShowForm((v) => !v)}
              aria-expanded={showForm}
            >
              {showForm ? '− hide add form' : '+ pin something new'}
            </button>

            {showForm && (
              <div className="add-form">
                <label className="field">
                  <span className="eyebrow">your dream / goal</span>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value.slice(0, MAX_TEXT))}
                    placeholder="land my dream job, travel to tokyo, run a 5k…"
                    rows={2}
                  />
                </label>

                <label className="field">
                  <span className="eyebrow">image url (optional)</span>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-…"
                  />
                  {imageUrl.trim() && <ImagePreview url={imageUrl.trim()} />}
                  {imageHint && <p className="field-hint">{imageHint}</p>}
                  {!imageHint && imageUrl.trim() && (
                    <p className="field-hint field-hint--ok">Looks like a direct image link.</p>
                  )}
                </label>

                <div className="picker-row">
                  <p className="eyebrow picker-label">emoji</p>
                  <div className="emoji-picker">
                    {EMOJIS.map((e) => (
                      <button
                        key={e}
                        type="button"
                        className={`chip${emoji === e ? ' is-active' : ''}`}
                        onClick={() => setEmoji(e)}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="picker-row">
                  <p className="eyebrow picker-label">color</p>
                  <div className="color-picker">
                    {CARD_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`color-chip${color === c.id ? ' is-active' : ''}`}
                        style={{ background: c.bg }}
                        onClick={() => setColor(c.id)}
                        aria-label={c.label}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="big-button"
                  onClick={pinCard}
                  disabled={!text.trim() || data.cards.length >= 24}
                >
                  pin to board
                </button>
                <p className="hint">drag cards around · everything saves in your browser</p>
              </div>
            )}
          </section>

          {data.cards.length > 0 && (
            <button
              type="button"
              className="text-button"
              onClick={() => {
                if (window.confirm('Clear your whole vision board?')) {
                  setData(clearBoard())
                }
              }}
            >
              clear board
            </button>
          )}
        </main>
      </div>
    </div>
  )
}
