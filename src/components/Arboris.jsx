import { useState } from 'react'
import { CircleDot, Globe } from 'lucide-react'
import Brand from './Brand.jsx'
import logo from '../assets/arboris.svg'

const ICONS = {
  file: 'M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM14 2v6h6M8 13h8M8 17h6',
  code: 'm16 18 6-6-6-6M8 6l-6 6 6 6',
  tag: 'M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4zM7.5 7.5h.01',
  tasks: 'm3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8',
  lock: 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4',
}

// Düğümlerin 400 × 340'lık tuvaldeki yeri. Çizgiler de aynı koordinatlardan çıkar.
const NODES = [
  { icon: 'file', color: '#475569', x: 200, y: 48, edge: 'M52 152H116Q126 152 126 142V58Q126 48 136 48H200' },
  { icon: 'code', color: '#2f9fe8', x: 200, y: 152, edge: 'M52 152H200' },
  { icon: 'tag', color: '#f5317f', x: 200, y: 256, edge: 'M52 152H116Q126 152 126 162V246Q126 256 136 256H200' },
  { icon: 'tasks', color: '#2f7d5b', x: 344, y: 98, edge: 'M52 152H262Q272 152 272 142V108Q272 98 282 98H344' },
  { icon: 'lock', color: '#7c5cd6', x: 344, y: 206, edge: 'M52 152H262Q272 152 272 162V196Q272 206 282 206H344' },
]

const at = (x, y) => ({ left: `${x / 4}%`, top: `${y / 3.4}%` })
const inlineCode = (text) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))

/* Arboris'in kendi arayüzünden: özellikler, notlar gibi dallanan bir grafikte durur.
   Bir düğüm seçilince dalı yeşile döner ve notu altta açılır. */
function Graph({ t }) {
  const [selected, setSelected] = useState(0)
  const note = t.nodes[selected]

  return (
    <div className="graph">
      <div className="graph-canvas" role="group" aria-label={t.graphLabel}>
        <svg viewBox="0 0 400 340" aria-hidden="true">
          {NODES.map((n, i) => <path key={i} d={n.edge} />)}
          <path className="on" d={NODES[selected].edge} />
        </svg>
        <span className="node root" style={at(52, 152)}>
          <img src={logo} alt="" width="52" height="52" />
          <span>Arboris</span>
        </span>
        {NODES.map((n, i) => (
          <button key={i} type="button" className="node" style={at(n.x, n.y)} aria-pressed={i === selected} onClick={() => setSelected(i)}>
            <svg viewBox="-9 -9 42 42" style={{ background: n.color }} aria-hidden="true"><path d={ICONS[n.icon]} /></svg>
            <span>{t.nodes[i].name}</span>
          </button>
        ))}
      </div>
      <div className="graph-note" aria-live="polite">
        <strong>{note.title ?? note.name}</strong>
        <p>{inlineCode(note.text)}</p>
      </div>
    </div>
  )
}

export default function Arboris({ t }) {
  return (
    <article className="card arboris">
      <div className="card-text">
        <p className="state"><CircleDot />{t.status}</p>
        <h3>Arboris</h3>
        {t.desc.map((p) => <p key={p}>{inlineCode(p)}</p>)}
        <div className="actions">
          <a className="btn" href="https://arborisapp.com/" target="_blank" rel="noopener noreferrer"><Globe />arborisapp.com</a>
          <a className="btn btn-line" href="https://www.instagram.com/arborisnotes/" target="_blank" rel="noopener noreferrer" aria-label="Instagram: @arborisnotes">
            <Brand name="instagram" size={19} mono />
            @arborisnotes
          </a>
        </div>
      </div>
      <Graph t={t} />
    </article>
  )
}
