import { useEffect, useState } from 'react'
import { ArrowUp, Check, Copy, Mail, MapPin, MessageSquare, Send, Sparkles, User } from 'lucide-react'
import { EMAIL, SOCIALS } from '../content.js'
import Brand from './Brand.jsx'
import Stop from './Stop.jsx'

export default function Contact({ t, home }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      // Pano izni yoksa adres zaten ekranda seçilebilir durumda.
    }
  }

  // Sunucu yok: form, ziyaretçinin kendi e-posta uygulamasında hazır bir taslak açar.
  const submit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="contact" id="contact" data-line="base">
      <div className="wrap contact-grid">
        <Stop x="calc(var(--gut) / -2)" top="0.6em" />
        <div className="info">
          <h2>{t.title}</h2>
          <p className="mail">
            <a href={`mailto:${EMAIL}`}><Mail />{EMAIL}</a>
            <button type="button" onClick={copy} aria-live="polite">{copied ? <Check /> : <Copy />}{copied ? t.copied : t.copy}</button>
          </p>
          <dl>
            <div><dt><MapPin />{t.location}</dt><dd>{t.locationValue}</dd></div>
            <div><dt><Sparkles />{t.status}</dt><dd>{t.statusValue}</dd></div>
          </dl>
          <ul className="socials" aria-label={t.socials}>
            {SOCIALS.map((s) => (
              <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer"><Brand name={s.icon} />{s.name}</a></li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit}>
          <label htmlFor="name"><User />{t.name}</label>
          <input id="name" name="name" autoComplete="name" required />
          <label htmlFor="email"><Mail />{t.email}</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="message"><MessageSquare />{t.message}</label>
          <textarea id="message" name="message" rows="5" required aria-describedby="form-hint" />
          <button className="btn" type="submit"><Send />{t.send}</button>
          <p id="form-hint">{t.hint}</p>
        </form>
      </div>
      <footer>
        <div className="wrap">
          <span>© 2026 Efe Kaya</span>
          <a href="#home"><ArrowUp />{home}</a>
        </div>
      </footer>
    </section>
  )
}
