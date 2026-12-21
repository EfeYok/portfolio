import { useEffect, useRef } from 'react'
import { FolderOpen, Mail } from 'lucide-react'
import Mark from './Mark.jsx'

/* Harfler imleç yaklaştıkça genişler (fontun genişlik ekseni). */
function StretchName() {
  const name = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const letters = [...name.current.querySelectorAll('.letter')]
    const onMove = (e) => {
      if (window.scrollY > window.innerHeight) return
      for (const letter of letters) {
        const r = letter.getBoundingClientRect()
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
        letter.style.fontStretch = `${Math.round(100 + 50 * Math.max(0, 1 - d / 260))}%`
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <h1 ref={name}>
      <span className="sr-only">Efe Kaya</span>
      {['Efe', 'Kaya'].map((word) => (
        <span key={word} className="word" aria-hidden="true">
          {[...word].map((char, i) => <span key={i} className="letter">{char}</span>)}
        </span>
      ))}
    </h1>
  )
}

export default function Hero({ t }) {
  return (
    <section className="hero" data-line="base">
      <div className="hero-inner wrap">
        <div className="hero-text">
          <StretchName />
          <p className="role">{t.role}</p>
          <p className="desc">{t.desc}</p>
          <div className="actions">
            <a className="btn" href="#projects"><FolderOpen />{t.projects}</a>
            <a className="btn btn-line" href="#contact"><Mail />{t.contact}</a>
          </div>
          <p className="status">{t.status}</p>
        </div>
        <Mark />
      </div>
    </section>
  )
}
