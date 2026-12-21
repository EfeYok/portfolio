// Yol matematiği: duraklar arasını teknik çizim gibi düz çizgiler ve yuvarlatılmış
// köşelerle bağlar. Yol hiç yukarı çıkmadığı için her yüksekliğin yolda tek karşılığı vardır.

const RADIUS = 18
const CORNER_STEPS = 8

export function buildTrail(stops) {
  const xs = [stops[0].x]
  const ys = [stops[0].y]
  const length = [0]
  let d = `M${stops[0].x} ${stops[0].y}`

  const add = (x, y) => {
    const n = xs.length - 1
    length.push(length[n] + Math.hypot(x - xs[n], y - ys[n]))
    xs.push(x)
    ys.push(y)
  }
  const line = (x, y) => {
    d += `L${x} ${y}`
    add(x, y)
  }
  const corner = (cx, cy, x, y) => {
    const x0 = xs[xs.length - 1]
    const y0 = ys[ys.length - 1]
    d += `Q${cx} ${cy} ${x} ${y}`
    for (let s = 1; s <= CORNER_STEPS; s++) {
      const t = s / CORNER_STEPS
      const u = 1 - t
      add(u * u * x0 + 2 * u * t * cx + t * t * x, u * u * y0 + 2 * u * t * cy + t * t * y)
    }
  }

  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1]
    const b = stops[i]
    b.y = Math.max(b.y, a.y + 1)
    const dx = b.x - a.x
    if (Math.abs(dx) > 1) {
      const turn = (a.y + b.y) / 2
      const r = Math.min(RADIUS, Math.abs(dx) / 2, (b.y - a.y) / 2)
      const side = Math.sign(dx) * r
      line(a.x, turn - r)
      corner(a.x, turn, a.x + side, turn)
      line(b.x - side, turn)
      corner(b.x, turn, b.x, turn + r)
    }
    line(b.x, b.y)
  }
  return { d, xs, ys, length, total: length[length.length - 1] }
}

// `from` listesindeki değerin, `to` listesindeki karşılığını bulur.
function interpolate(from, to, value) {
  let lo = 0
  let hi = from.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (from[mid] < value) lo = mid + 1
    else hi = mid
  }
  if (lo === 0) return to[0]
  const span = from[lo] - from[lo - 1]
  const k = span ? Math.min(1, (value - from[lo - 1]) / span) : 1
  return to[lo - 1] + (to[lo] - to[lo - 1]) * k
}

export const lengthAtY = (trail, y) => interpolate(trail.ys, trail.length, y)

export const pointAt = (trail, len) => ({
  x: interpolate(trail.length, trail.xs, len),
  y: interpolate(trail.length, trail.ys, len),
})
