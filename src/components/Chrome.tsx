import { useEffect, useState } from 'react'
import { identity, socials } from '../config/site'
import { SocialLogo } from './icons/SocialLogo'

const links = [
  { href: '#apropos', label: 'À propos' },
  { href: '#nom', label: 'Le nom' },
  { href: '#contenus', label: 'Contenus' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#cosplay', label: 'Cosplay' },
]

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('locked')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('locked')
    }
  }, [open])

  return (
    <header className={`nav${solid ? ' nav--solid' : ''}${open ? ' nav--open' : ''}`}>
      <div className="nav__bar">
        <a className="nav__logo" href="#accueil" onClick={() => setOpen(false)}>
          Lee Thi Hong<span className="nav__logo-glyph" lang="zh">紅</span>
        </a>
        <nav className="nav__links" aria-label="Navigation principale">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <a className="nav__cta" href="#contact">Contact</a>
        <button
          className="nav__burger"
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>
      <nav id="menu-mobile" className="nav__sheet" aria-label="Menu mobile" hidden={!open}>
        {[...links, { href: '#contact', label: 'Contact' }].map((l, i) => (
          <a key={l.href} href={l.href} style={{ transitionDelay: `${60 + i * 40}ms` }} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export function Contact() {
  return (
    <section className="contact section" id="contact" aria-labelledby="contact-titre">
      <div className="wrap">
        <header className="head head--center" data-reveal>
          <p className="eyebrow">Collaborations · Presse · Marques</p>
          <h2 id="contact-titre" className="contact__title">
            Créons quelque chose
            <br />
            <em>de beau.</em>
          </h2>
          <a className="btn btn--primary btn--lg" href={socials.find((s) => s.id === 'whatsapp')?.href} target="_blank" rel="noreferrer">
            Écrire à Lee
          </a>
        </header>
        <ul className="socials">
          {socials.map((s, i) => (
            <li key={s.id} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <a className={`social social--${s.id}`} href={s.href} target="_blank" rel="noreferrer">
                <span className="social__icon"><SocialLogo name={s.id} size={52} /></span>
                <span className="social__name">{s.name}</span>
                <span className="social__handle">{s.handle}</span>
                <span className="social__note">{s.note}</span>
                <span className="social__cta">
                  {s.id === 'whatsapp' ? 'Écrire' : s.id === 'snapchat' ? 'Ajouter' : 'Suivre'}
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__big" aria-hidden="true">Lee Thi Hong<span lang="zh">紅</span></p>
        <div className="footer__row">
          <span>© {new Date().getFullYear()} {identity.fullName}</span>
          <span>{identity.role} · {identity.location} 🇸🇳</span>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </div>
    </footer>
  )
}
