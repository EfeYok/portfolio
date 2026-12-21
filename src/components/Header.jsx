import { useEffect, useState } from 'react'
import { BadgeCheck, FolderOpen, Layers, Mail, User } from 'lucide-react'

const SECTIONS = [
  ['about', User],
  ['skills', Layers],
  ['certificate', BadgeCheck],
  ['projects', FolderOpen],
  ['contact', Mail],
]

export default function Header({ t, lang, setLang }) {
  const [active, setActive] = useState('')

  useEffect(() => {
    // Ekranın ortasından geçen bölüm etkin sayılır.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
          else setActive((id) => (id === e.target.id ? '' : id))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    SECTIONS.forEach(([id]) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="header">
      <a className="logo" href="#home" aria-label={t.home}>
        <img src="/favicon.svg" alt="" width="40" height="40" />
      </a>
      <nav className="nav" aria-label={t.navLabel}>
        {SECTIONS.map(([id, Icon]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
            <Icon />
            {t.nav[id]}
          </a>
        ))}
      </nav>
      <div className="lang" role="group" aria-label={t.langLabel}>
        {['tr', 'en'].map((code) => (
          <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  )
}
