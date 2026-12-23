import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { galleryFilters, photos, type GalleryFilter, type Photo } from '../config/site'

function Segmented({ value, onChange }: { value: GalleryFilter; onChange: (f: GalleryFilter) => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState({ x: 0, w: 0 })
  useLayoutEffect(() => {
    const measure = () => {
      const btn = wrap.current?.querySelector<HTMLButtonElement>(`[data-f="${value}"]`)
      if (btn) setPill({ x: btn.offsetLeft, w: btn.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [value])
  return (
    <div ref={wrap} className="seg" role="group" aria-label="Filtrer la galerie">
      <span className="seg__pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />
      {galleryFilters.map((f) => (
        <button key={f} data-f={f} type="button" aria-pressed={value === f} onClick={() => onChange(f)}>
          {f}
        </button>
      ))}
    </div>
  )
}

/* Visionneuse : glisser 1:1 au doigt, projection de l'élan pour décider image suivante / précédente. */
function Lightbox({ list, index, onClose, onIndex }: { list: Photo[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const drag = useRef<{ x: number; t: number; hist: { x: number; t: number }[]; id: number } | null>(null)

  const go = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex])

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    document.documentElement.classList.add('locked')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('locked')
      prev?.focus()
    }
  }, [go, onClose])

  const setX = (x: number, animate: boolean) => {
    const el = track.current
    if (!el) return
    el.style.transition = animate ? 'transform 420ms cubic-bezier(.2,.9,.25,1)' : 'none'
    el.style.transform = `translate3d(${x}px,0,0)`
  }

  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, t: performance.now(), hist: [], id: e.pointerId }
    setX(0, false)
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    const atEdge = list.length < 2
    const x = atEdge ? (dx * 0.3) / (1 + Math.abs(dx) / 400) : dx
    d.hist.push({ x: e.clientX, t: performance.now() })
    if (d.hist.length > 5) d.hist.shift()
    setX(x, false)
  }
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    drag.current = null
    const dx = e.clientX - d.x
    const h = d.hist
    const v = h.length > 1 ? ((h[h.length - 1].x - h[0].x) / Math.max(1, h[h.length - 1].t - h[0].t)) * 1000 : 0
    const projected = dx + ((v / 1000) * 0.998) / (1 - 0.998)
    const w = window.innerWidth
    if (Math.abs(dx) < 6) {
      setX(0, true)
      return
    }
    if (projected < -w * 0.35 && list.length > 1) {
      setX(-w, true)
      window.setTimeout(() => { go(1); setX(0, false) }, 260)
    } else if (projected > w * 0.35 && list.length > 1) {
      setX(w, true)
      window.setTimeout(() => { go(-1); setX(0, false) }, 260)
    } else setX(0, true)
  }

  const p = list[index]
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Visionneuse de photos" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="lb__top">
        <span className="lb__count">{index + 1} / {list.length}</span>
        <button ref={closeBtn} className="lb__btn" type="button" onClick={onClose} aria-label="Fermer">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div className="lb__viewport" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <div ref={track} className="lb__track">
          <img key={p.src} src={p.src} alt={p.alt} draggable={false} />
        </div>
      </div>
      <button className="lb__btn lb__nav lb__nav--prev" type="button" onClick={() => go(-1)} aria-label="Photo précédente">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <button className="lb__btn lb__nav lb__nav--next" type="button" onClick={() => go(1)} aria-label="Photo suivante">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <p className="lb__caption">{p.alt}</p>
    </div>
  )
}

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>('Tout')
  const [open, setOpen] = useState<number | null>(null)
  const list = filter === 'Tout' ? photos : photos.filter((p) => p.tag === filter)

  return (
    <section className="gallery section" id="galerie" aria-labelledby="galerie-titre">
      <div className="wrap">
        <header className="gallery__head" data-reveal>
          <div>
            <p className="eyebrow">Galerie</p>
            <h2 id="galerie-titre" className="h2">
              Ses images.
              <br />
              <span className="muted">Son regard.</span>
            </h2>
          </div>
          <Segmented value={filter} onChange={setFilter} />
        </header>
        <div className="masonry" key={filter}>
          {list.map((p, i) => (
            <button
              key={p.src}
              type="button"
              className={`tile${p.wide ? ' tile--wide' : ''}`}
              style={{ animationDelay: `${Math.min(i, 10) * 45}ms` }}
              onClick={() => setOpen(i)}
              aria-label={`Agrandir : ${p.alt}`}
            >
              <img src={p.src} alt="" loading="lazy" decoding="async" />
              <span className="tile__tag">{p.tag}</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null ? <Lightbox list={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} /> : null}
    </section>
  )
}
