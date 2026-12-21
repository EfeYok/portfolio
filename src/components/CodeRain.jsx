import { useEffect, useRef } from 'react'

const GLYPHS = '0123456789ABCDEF<>/$#&%{}[];:=+*'
const CELL = 18
const FRAME = 85

/* Arka planda ağır ağır akan yeşil karakterler. Ekranda değilken durur. */
export default function CodeRain() {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let drops = []
    let timer = 0

    const step = () => {
      // Her karede hafif siyah sürmek, eski harflerin sönerek iz bırakmasını sağlar.
      ctx.fillStyle = 'rgba(0, 0, 0, 0.09)'
      ctx.fillRect(0, 0, el.width, el.height)
      ctx.fillStyle = '#00ff66'
      ctx.font = `14px 'JetBrains Mono Variable', monospace`
      drops.forEach((y, i) => {
        ctx.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], i * CELL, y * CELL)
        drops[i] = y * CELL > el.height && Math.random() > 0.96 ? 0 : y + 1
      })
    }

    const resize = () => {
      el.width = el.offsetWidth
      el.height = el.offsetHeight
      const rows = Math.ceil(el.height / CELL)
      drops = Array.from({ length: Math.ceil(el.width / CELL) }, () => Math.floor(Math.random() * rows * 2) - rows)
      for (let i = 0; i < rows; i++) step()
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(el)
    const visible = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (entry.isIntersecting && !still) timer = setInterval(step, FRAME)
    })
    visible.observe(el)
    return () => {
      clearInterval(timer)
      sizes.disconnect()
      visible.disconnect()
    }
  }, [])

  return <canvas ref={canvas} className="rain" aria-hidden="true" />
}
