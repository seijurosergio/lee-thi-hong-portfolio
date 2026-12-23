import { useEffect, useRef } from 'react'
import { cosplay, identity, interests, musicArtist, nameStory, pillars } from '../config/site'
import { useReducedMotion } from '../motion'

export function NameStory() {
  return (
    <section className="name section" id="nom" aria-labelledby="nom-titre">
      <div className="wrap">
        <header className="head" data-reveal>
          <p className="eyebrow">Le nom</p>
          <h2 id="nom-titre" className="h2">
            Trois syllabes.
            <br />
            <span className="muted">Une histoire.</span>
          </h2>
        </header>
        <ol className="name__grid">
          {nameStory.map((n, i) => (
            <li key={n.word} className={`name__card${n.glyph ? ' name__card--red' : ''}`} data-reveal style={{ transitionDelay: `${i * 110}ms` }}>
              <span className="name__index">0{i + 1}</span>
              <span className="name__word">
                {n.word}
                {n.glyph ? <span className="name__glyph" lang="zh">{n.glyph}</span> : null}
              </span>
              <span className="name__meaning">{n.meaning}</span>
              <p>{n.text}</p>
            </li>
          ))}
        </ol>
        <p className="name__note" data-reveal>
          Née un <strong>{identity.birthday}</strong>, Journée mondiale de l’eau.
        </p>
      </div>
    </section>
  )
}

function PillarVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.3 })
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])
  return <video ref={ref} src={src} muted loop playsInline preload="metadata" aria-label="Extrait de vlog de Lee Thi Hong" />
}

export function Pillars() {
  return (
    <section className="pillars section" id="contenus" aria-labelledby="contenus-titre">
      <div className="wrap">
        <header className="head" data-reveal>
          <p className="eyebrow">Ce qu’elle crée</p>
          <h2 id="contenus-titre" className="h2">
            Quatre mots.
            <br />
            <span className="muted">Tout un univers.</span>
          </h2>
        </header>
        <div className="pillars__grid">
          {pillars.map((p, i) => (
            <article key={p.id} className={`pillar pillar--${p.id}`} data-reveal style={{ transitionDelay: `${(i % 2) * 110}ms` }}>
              <div className="pillar__media">
                {p.video ? <PillarVideo src={p.media} /> : <img src={p.media} alt="" loading="lazy" />}
              </div>
              <div className="pillar__body">
                <span className="pillar__word">{p.word}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Cosplay() {
  return (
    <section className="cosplay section" id="cosplay" aria-labelledby="cosplay-titre">
      <div className="wrap cosplay__grid">
        <div className="cosplay__text">
          <p className="eyebrow eyebrow--light" data-reveal>Anime &amp; cosplay</p>
          <h2 id="cosplay-titre" className="h2" data-reveal>
            L’autre moitié
            <br />
            <span className="cosplay__accent">de son monde.</span>
          </h2>
          <p className="cosplay__lead" data-reveal>
            Mangas, anime, cosplay. Son premier personnage incarné : <strong>{cosplay.done}</strong>. Son anime de cœur du moment : <strong>{cosplay.anime}</strong>.
          </p>
          <div className="cosplay__muse" data-reveal>
            <span className="cosplay__label">Sa muse</span>
            <p className="cosplay__muse-name">{cosplay.inspiration}</p>
            <p className="cosplay__muse-from">{cosplay.inspirationFrom} · {cosplay.inspirationWhy}</p>
          </div>
          <div data-reveal>
            <span className="cosplay__label">Les personnages où elle se reconnaît</span>
            <ul className="chips chips--dark">
              {cosplay.characters.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
        <div className="cosplay__visual" data-reveal>
          <img className="cosplay__img cosplay__img--back" src={cosplay.images[1]} alt="" loading="lazy" />
          <img className="cosplay__img cosplay__img--front" src={cosplay.images[0]} alt={`Illustration de ${cosplay.inspiration}, ${cosplay.inspirationFrom}`} loading="lazy" />
          <span className="cosplay__caption">Référence : {cosplay.inspiration}</span>
        </div>
      </div>
    </section>
  )
}

export function Interests() {
  const loop = [...interests, ...interests]
  return (
    <section className="interests" aria-labelledby="interets-titre">
      <div className="wrap head head--center" data-reveal>
        <p className="eyebrow">Ce qui la fait vibrer</p>
        <h2 id="interets-titre" className="h2">
          Et en fond sonore,
          <br />
          <span className="muted">{musicArtist}.</span>
        </h2>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {loop.map((w, i) => (
            <span key={i}>{w}<i>✦</i></span>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {interests.map((w) => <li key={w}>{w}</li>)}
      </ul>
    </section>
  )
}
