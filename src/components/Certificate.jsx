import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Terminal } from 'lucide-react'
import { CERTIFICATE_URL } from '../content.js'
import Brand from './Brand.jsx'
import CodeRain from './CodeRain.jsx'
import Stop from './Stop.jsx'

/* Siber Konsey sertifikası, bir terminal çıktısı olarak. Satırlar ekrana gelince yazılır. */
export default function Certificate({ t }) {
  const terminal = useRef(null)
  const [state, setState] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setState('waiting')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setState('typing')
        observer.disconnect()
      },
      { threshold: 0.35 },
    )
    observer.observe(terminal.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="certificate" id="certificate" data-line="green">
      <CodeRain />
      <div className="wrap certificate-grid">
        <Stop x="calc(var(--gut) / -2)" top="0" />
        <div className="certificate-text">
          <p className="issuer"><Brand name="kali" size={30} />{t.issuer}</p>
          <h2>{t.title}</h2>
          <p>{t.desc}</p>
          <a className="btn" href={CERTIFICATE_URL} target="_blank" rel="noopener noreferrer"><ExternalLink />{t.verify}</a>
        </div>
        <div ref={terminal} className={`terminal ${state}`}>
          <div className="terminal-bar"><Terminal />efe@kali: ~</div>
          <div className="terminal-body">
            <p className="command" style={{ '--n': 0 }}><span aria-hidden="true">$ </span>cat faz-1/{t.file}</p>
            <dl>
              {t.rows.map(([key, value], i) => (
                <div key={key} style={{ '--n': i + 1 }}><dt>{key}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <p className="approved" style={{ '--n': t.rows.length + 1 }}>[✓] {t.approved}</p>
            <p className="command" style={{ '--n': t.rows.length + 2 }} aria-hidden="true">$ <span className="cursor" /></p>
          </div>
        </div>
      </div>
    </section>
  )
}
