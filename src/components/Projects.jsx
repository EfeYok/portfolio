import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, CircleDot, Globe } from 'lucide-react'
import Arboris from './Arboris.jsx'
import Brand from './Brand.jsx'
import Stop from './Stop.jsx'
import gloyisLogo from '../assets/gloyis.webp'
import glimpzLogo from '../assets/glimpz.webp'
import arborisLogo from '../assets/arboris.svg'

const TABS = [
  ['Gloyis', gloyisLogo],
  ['Glimpz', glimpzLogo],
  ['Arboris', arborisLogo],
]
const LAST = TABS.length - 1

// styles.css'teki "sabitlenen sahne" sorgusuyla aynı olmalı.
const PINNED = '(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)'

const clamp = (v) => Math.min(1, Math.max(0, v))

// Her kart bir süre yerinde durur, geçiş aradaki kısa bölümde olur.
function settle(value) {
  const i = Math.floor(value)
  const f = clamp((value - i - 0.28) / 0.44)
  return i + f * f * (3 - 2 * f)
}

/* Geniş ekranda bölüm sabit kalır, sayfa kaydırması kartları yana iter.
   Telefonda ve hareket azaltıldığında kartlar elle yana kaydırılır. */
function useCarousel() {
  const section = useRef(null)
  const stage = useRef(null)
  const track = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const pinned = window.matchMedia(PINNED)
    let current = 0
    let frame = 0
    let last = 0

    const target = () => {
      const travel = section.current.offsetHeight - stage.current.offsetHeight
      const top = stage.current.parentElement.getBoundingClientRect().top
      const bar = parseFloat(getComputedStyle(stage.current).top) || 0
      return settle(clamp((bar - top) / travel) * LAST)
    }

    const draw = () => {
      const cards = [...track.current.children]
      const step = cards[1].offsetLeft - cards[0].offsetLeft
      track.current.style.transform = `translateX(${-current * step}px)`
      cards.forEach((card, i) => {
        const away = i - current
        card.style.opacity = away < 0 ? clamp(1 + away * 1.5) : 1 - 0.6 * clamp(away)
      })
      setActive(Math.round(current))
    }

    const tick = (now) => {
      const dt = Math.min(64, now - last)
      last = now
      const diff = target() - current
      const done = Math.abs(diff) < 0.001
      current += done ? diff : diff * (1 - Math.exp(-dt / 90))
      draw()
      frame = done ? 0 : requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!pinned.matches || frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const onSwipe = () => {
      if (pinned.matches) return
      const el = track.current
      const end = el.scrollWidth - el.clientWidth
      setActive(end > 0 ? Math.round((el.scrollLeft / end) * LAST) : 0)
    }

    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      track.current.style.transform = ''
      for (const card of track.current.children) card.style.opacity = ''
      if (pinned.matches) {
        track.current.scrollLeft = 0
        current = target()
        draw()
      } else onSwipe()
    }

    const el = track.current
    reset()
    pinned.addEventListener('change', reset)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', reset)
    el.addEventListener('scroll', onSwipe, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      pinned.removeEventListener('change', reset)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', reset)
      el.removeEventListener('scroll', onSwipe)
    }
  }, [])

  const goTo = useCallback((index) => {
    const i = Math.min(LAST, Math.max(0, index))
    if (window.matchMedia(PINNED).matches) {
      const box = section.current.getBoundingClientRect()
      const bar = parseFloat(getComputedStyle(stage.current).top) || 0
      const travel = section.current.offsetHeight - stage.current.offsetHeight
      window.scrollTo({ top: window.scrollY + box.top - bar + (travel * i) / LAST })
    } else {
      const cards = track.current.children
      track.current.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' })
    }
  }, [])

  return { section, stage, track, active, goTo }
}

function Gloyis({ t }) {
  return (
    <article className="card gloyis">
      <div className="card-text">
        <h3>Gloyis Collective</h3>
        {t.body.map((p) => <p key={p}>{p}</p>)}
        <div className="actions">
          <a className="btn" href="https://gloyis.com/" target="_blank" rel="noopener noreferrer"><Globe />gloyis.com</a>
        </div>
      </div>
      <div className="card-visual"><img src={gloyisLogo} alt="" width="438" height="373" /></div>
    </article>
  )
}

function Glimpz({ t }) {
  return (
    <article className="card glimpz">
      <div className="card-text">
        <p className="state"><CircleDot />{t.status}</p>
        <h3>Glimpz App</h3>
        <p>{t.desc}</p>
        <ul className="tags">
          {t.tags.map(([name, brand]) => <li key={name}><Brand name={brand} size={20} />{name}</li>)}
        </ul>
      </div>
      <div className="card-visual"><img src={glimpzLogo} alt="" width="820" height="820" /></div>
    </article>
  )
}

export default function Projects({ t }) {
  const { section, stage, track, active, goTo } = useCarousel()

  // Klavyeyle ekran dışındaki bir karta geçilirse o kart öne gelir.
  const onFocus = (e) => {
    const index = [...track.current.children].findIndex((card) => card.contains(e.target))
    if (index !== active && e.target.matches(':focus-visible')) goTo(index)
  }

  return (
    <section ref={section} className="projects" id="projects" data-line="base">
      <div ref={stage} className="stage wrap">
        <div className="stage-head">
          <h2>{t.title}</h2>
          <div className="stage-nav" role="group" aria-label={t.title}>
            {TABS.map(([name, logo], i) => (
              <button key={name} type="button" className="tab" aria-pressed={active === i} onClick={() => goTo(i)}>
                <img src={logo} alt="" width="24" height="24" />
                {name}
              </button>
            ))}
            <button type="button" className="arrow" aria-label={t.previous} disabled={active === 0} onClick={() => goTo(active - 1)}><ChevronLeft /></button>
            <button type="button" className="arrow" aria-label={t.next} disabled={active === LAST} onClick={() => goTo(active + 1)}><ChevronRight /></button>
          </div>
        </div>
        <div ref={track} className="track" onFocus={onFocus}>
          <Gloyis t={t.gloyis} />
          <Glimpz t={t.glimpz} />
          <Arboris t={t.arboris} />
        </div>
      </div>
      <Stop x="calc(var(--gut) / 2)" top="var(--pad)" />
      <Stop x="calc(var(--gut) / 2)" bottom="0" />
    </section>
  )
}
