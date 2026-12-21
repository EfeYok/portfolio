import { useEffect, useRef, useState } from 'react'
import { content } from './content.js'
import Trail from './components/Trail.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Certificate from './components/Certificate.jsx'
import Projects from './components/Projects.jsx'
import Activity from './components/Activity.jsx'
import Contact from './components/Contact.jsx'

function savedLang() {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'tr'
  } catch {
    return 'tr'
  }
}

export default function App() {
  const [lang, setLang] = useState(savedLang)
  const main = useRef(null)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // Gizli sekmede depolama kapalı olabilir; dil seçimi yine çalışır.
    }
  }, [lang])

  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} />
      <main ref={main} id="home">
        <Hero t={t.hero} />
        <About t={t.about} />
        <Skills t={t.skills} />
        <Certificate t={t.certificate} />
        <Projects t={t.projects} />
        <Activity t={t.activity} lang={lang} />
        <Contact t={t.contact} home={t.home} />
        <Trail container={main} />
      </main>
    </>
  )
}
