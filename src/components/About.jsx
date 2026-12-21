import { Code, GraduationCap, ShieldCheck } from 'lucide-react'
import Stop from './Stop.jsx'

const ICONS = [GraduationCap, Code, ShieldCheck]

export default function About({ t }) {
  return (
    <section className="about" id="about" data-line="base">
      <div className="wrap">
        <div className="split">
          <Stop x="calc(var(--gut) / -2)" top="0" />
          <h2>{t.title}</h2>
          <div>
            <p className="lead">{t.lead}</p>
            <div className="about-body">
              {t.body.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <Stop x="calc(var(--gut) / -2)" bottom="0" />
        </div>
        <ol className="stations">
          {t.stations.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <li key={i}>
                <span className="mark" data-stop="" aria-hidden="true" />
                <h3><Icon />{s.label}</h3>
                <p>{s.value}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
