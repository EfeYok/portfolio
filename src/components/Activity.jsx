import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import Brand from './Brand.jsx'
import Stop from './Stop.jsx'

const EMPTY = Array.from({ length: 371 }, () => ({ level: 0 }))
const parse = (date) => new Date(`${date}T00:00`)

export default function Activity({ t, lang }) {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [hover, setHover] = useState(null)
  const scroller = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/contributions', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then(setData)
      .catch(() => !controller.signal.aborted && setFailed(true))
    return () => controller.abort()
  }, [])

  // Dar ekranda takvim yana kayar; en yeni haftalar görünerek açılsın.
  useEffect(() => {
    scroller.current.scrollLeft = scroller.current.scrollWidth
  }, [data])

  const days = data?.days ?? EMPTY
  const offset = data ? parse(days[0].date).getDay() : 0
  const weeks = Math.ceil((days.length + offset) / 7)
  const monthName = new Intl.DateTimeFormat(lang, { month: 'short' })
  const fullDate = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' })

  const months = []
  if (data) {
    days.forEach((d, i) => {
      const column = Math.floor((i + offset) / 7) + 1
      const previous = months[months.length - 1]
      if (d.date.endsWith('-01') && column < weeks - 1 && (!previous || column - previous.column > 2)) {
        months.push({ column, name: monthName.format(parse(d.date)) })
      }
    })
  }

  const summary = failed ? t.failed : data ? t.total(data.total) : t.loading
  const detail = hover ? t.day(fullDate.format(parse(hover.date)), hover.count) : summary

  return (
    <section className="activity" data-line="base">
      <div className="wrap">
        <Stop x="calc(var(--gut) / -2)" top="0" />
        <div className="activity-head">
          <h2><Brand name="github" size="0.82em" mono />{t.title}</h2>
          <a className="btn btn-line" href="https://github.com/EfeYok" target="_blank" rel="noopener noreferrer"><ExternalLink />{t.profile}</a>
        </div>
        <div className="calendar" ref={scroller}>
          <div className="calendar-grid" style={{ '--weeks': weeks }} role="img" aria-label={summary} onPointerLeave={() => setHover(null)}>
            {months.map((m) => <span key={m.column} className="month" style={{ gridColumn: `${m.column} / span 3` }}>{m.name}</span>)}
            {days.map((d, i) => (
              <i
                key={i}
                data-level={d.level}
                style={{ gridColumn: Math.floor((i + offset) / 7) + 1, gridRow: ((i + offset) % 7) + 2 }}
                onPointerEnter={d.date ? () => setHover(d) : undefined}
              />
            ))}
          </div>
        </div>
        <div className="activity-foot">
          <p>{detail}</p>
          <p className="legend" aria-hidden="true">{t.less}{[0, 1, 2, 3, 4].map((l) => <i key={l} data-level={l} />)}{t.more}</p>
        </div>
      </div>
    </section>
  )
}
