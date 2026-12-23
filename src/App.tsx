import { useReveal } from './motion'
import { Nav, Contact, Footer } from './components/Chrome'
import { Hero, Stats, Statement } from './components/Hero'
import { NameStory, Pillars, Cosplay, Interests } from './components/Story'
import { Gallery } from './components/Gallery'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Nav />
      <main id="contenu">
        <Hero />
        <Stats />
        <Statement />
        <NameStory />
        <Pillars />
        <Gallery />
        <Cosplay />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
