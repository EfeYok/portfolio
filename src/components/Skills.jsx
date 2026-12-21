import { Database, Monitor, Wrench } from 'lucide-react'
import Brand from './Brand.jsx'
import Stop from './Stop.jsx'

const ICONS = [Monitor, Database, Wrench]

export default function Skills({ t }) {
  return (
    <section className="skills" id="skills" data-line="base">
      <div className="wrap">
        <Stop x="calc(100% + var(--gut) / 2)" top="calc(var(--pad) * -0.6)" />
        <h2>{t.title}</h2>
        <div className="skill-groups">
          {t.groups.map((group, i) => {
            const Icon = ICONS[i]
            return (
              <div className="skill-group" key={i}>
                <h3><Icon />{group.name}</h3>
                <ul>
                  {group.items.map(([name, ...brands]) => (
                    <li key={name}>
                      <span className="brands">{brands.map((b) => <Brand key={b} name={b} size={26} />)}</span>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
        <Stop x="calc(100% + var(--gut) / 2)" bottom="calc(var(--pad) * -1)" />
      </div>
    </section>
  )
}
