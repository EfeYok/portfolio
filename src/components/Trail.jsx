import { useEffect, useRef } from 'react'
import { buildTrail, lengthAtY, pointAt } from '../trail.js'

const COLORS = { base: '#767b84', green: '#00ff66' }

/* Sayfadaki [data-stop] noktalarından geçen tek bir çizgi; kaydırdıkça uzar.
   Rengini, üzerinden geçtiği bölümün data-line değerinden alır. */
export default function Trail({ container }) {
  const svg = useRef(null)
  const path = useRef(null)
  const gradient = useRef(null)
  const head = useRef(null)

  useEffect(() => {
    const main = container.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let trail = null
    let marks = []
    let current = 0
    let frame = 0
    let last = 0

    const draw = () => {
      const p = pointAt(trail, current)
      head.current.setAttribute('transform', `translate(${p.x} ${p.y})`)
      path.current.style.strokeDashoffset = trail.total - current
      for (const mark of marks) mark.el.classList.toggle('passed', p.y >= mark.y - 1)
    }

    const tick = (now) => {
      const dt = Math.min(64, now - last)
      last = now
      const diff = lengthAtY(trail, window.scrollY + window.innerHeight * 0.62) - current
      const done = reduced.matches || Math.abs(diff) < 0.5
      current += done ? diff : diff * (1 - Math.exp(-dt / 140))
      draw()
      frame = done ? 0 : requestAnimationFrame(tick)
    }

    const wake = () => {
      if (frame || !trail) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const build = () => {
      const box = main.getBoundingClientRect()
      const height = main.offsetHeight
      const progress = trail ? current / trail.total : 0
      const stops = [...main.querySelectorAll('[data-stop]')].map((el) => {
        const r = el.getBoundingClientRect()
        return { el, x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }
      })
      trail = buildTrail(stops)
      marks = stops.filter((s) => s.el.classList.contains('mark'))
      current = progress * trail.total

      svg.current.setAttribute('viewBox', `0 0 ${box.width} ${height}`)
      path.current.setAttribute('d', trail.d)
      path.current.setAttribute('pathLength', trail.total)
      path.current.style.strokeDasharray = trail.total

      gradient.current.setAttribute('y2', height)
      gradient.current.innerHTML = [...main.querySelectorAll('[data-line]')]
        .map((el) => {
          const color = COLORS[el.dataset.line]
          const from = el.offsetTop / height
          const to = (el.offsetTop + el.offsetHeight) / height
          return `<stop offset="${from}" stop-color="${color}"/><stop offset="${to}" stop-color="${color}"/>`
        })
        .join('')

      draw()
      wake()
    }

    const observer = new ResizeObserver(build)
    observer.observe(main)
    window.addEventListener('scroll', wake, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', wake)
      cancelAnimationFrame(frame)
    }
  }, [container])

  return (
    <svg ref={svg} className="trail" aria-hidden="true">
      <linearGradient ref={gradient} id="trail-color" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1" />
      <path ref={path} fill="none" stroke="url(#trail-color)" strokeWidth="2" />
      <ellipse ref={head} rx="10" ry="6.5" fill="var(--gold)" />
    </svg>
  )
}
