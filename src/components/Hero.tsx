import { useEffect, useRef, useState } from 'react'
import { identity, stats } from '../config/site'
import { useInView, useReducedMotion, useScrollProgress } from '../motion'
import { SocialLogo } from './icons/SocialLogo'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref, 'pin')

  return (
    <section ref={ref} className="hero" id="accueil" aria-label="Lee Thi Hong">
      <div className="hero__stage">
        <p className="hero__kicker">
          <span>{identity.role}</span>
          <span className="dot" aria-hidden="true" />
          <span>{identity.location}</span>
        </p>

        <figure className="hero__frame">
          <img
            className="hero__photo"
            src="/images/jxtotaku_DOCAXk-DNbq_01.jpg"
            alt="Portrait de Lee Thi Hong, voile chocolat et haut fleuri, dans la lumière du soir"
            fetchPriority="high"
          />
          <div className="hero__shade" aria-hidden="true" />
        </figure>

        <h1 className="hero__name">
          <span>Lee</span> <span>Thi</span> <span className="hero__hong">Hong<sup>紅</sup></span>
        </h1>

        <div className="hero__after">
          <p className="hero__lead">
            Mode, glow et vlogs depuis le Sénégal.
            <br />
            <em>Une douceur qui ose le rouge.</em>
          </p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#galerie">Voir son univers</a>
            <a className="btn btn--ghost" href="#contact">Collaborer</a>
          </div>
        </div>

        <span className="hero__scroll" aria-hidden="true">Défiler</span>
      </div>
    </section>
  )
}

function useCountUp(value: number, run: boolean, delay = 0) {
  const reduced = useReducedMotion()
  const [k, setK] = useState(reduced ? 1 : 0)
  useEffect(() => {
    if (reduced) { setK(1); return }
    if (!run) return
    let raf = 0
    let start = 0
    const dur = 2200
    const tick = (t: number) => {
      if (!start) start = t + delay
      const x = Math.min(1, Math.max(0, (t - start) / dur))
      setK(1 - Math.pow(1 - x, 4))
      if (x < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, value, reduced, delay])
  return k
}

const fmt = (n: number, d: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d })

function Hearts({ on }: { on: boolean }) {
  return (
    <span className={`hearts${on ? ' hearts--on' : ''}`} aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" style={{ ['--h' as string]: i }}>
          <path d="M12 21s-7.5-4.6-10-9.2C.3 8.6 2.1 4.5 6 4.5c2.3 0 3.6 1.3 4.4 2.5h3.2c.8-1.2 2.1-2.5 4.4-2.5 3.9 0 5.7 4.1 4 7.3C19.5 16.4 12 21 12 21z" fill="currentColor" />
        </svg>
      ))}
    </span>
  )
}

function StatCard({ s, i, run }: { s: (typeof stats)[number]; i: number; run: boolean }) {
  const k = useCountUp(s.value, run, i * 180)
  const done = k >= 1
  return (
    <li className={`stat stat--${s.kind}${run ? ' stat--run' : ''}${done ? ' stat--done' : ''}`} style={{ ['--k' as string]: k, ['--d' as string]: `${i * 120}ms` }}>
      <div className="stat__top">
        <span className={`stat__icon stat__icon--${s.platform}`}><SocialLogo name={s.platform} size={18} mono /></span>
        <span className="stat__platform">{s.platform === 'tiktok' ? 'TikTok' : 'Instagram'}</span>
      </div>
      <span className="stat__value" aria-hidden="true">
        {fmt(s.value * k, s.decimals)}
        <span className="stats__suffix">{s.suffix}</span>
        {s.kind === 'likes' ? <Hearts on={run} /> : null}
      </span>
      <span className="sr-only">{fmt(s.value, s.decimals)}{s.suffix} {s.label}</span>
      <span className="stat__bar" aria-hidden="true"><span /></span>
      <span className="stats__label">{s.label}</span>
    </li>
  )
}

export function Stats() {
  const [ref, seen] = useInView<HTMLElement>(0.35)
  return (
    <section ref={ref} className="stats section" aria-label="Communauté">
      <div className="wrap">
        <p className="eyebrow" data-reveal>Une communauté qui grandit</p>
        <ul className="stats__list">
          {stats.map((s, i) => <StatCard key={s.label} s={s} i={i} run={seen} />)}
        </ul>
      </div>
    </section>
  )
}

const statement =
  'Elle compose des tenues comme on écrit des phrases. Elle filme le quotidien comme un film. Et elle porte l’anime comme une seconde peau.'

export function Statement() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref, 'pin')
  const words = statement.split(' ')
  return (
    <section ref={ref} className="statement" id="apropos" aria-label="À propos">
      <div className="statement__stage">
        <div className="wrap">
          <p className="eyebrow">À propos</p>
          <p className="statement__text" style={{ ['--n' as string]: words.length }}>
            {words.map((w, i) => (
              <span key={i} style={{ ['--i' as string]: i }}>
                {w}{' '}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

