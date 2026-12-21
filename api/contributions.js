// GitHub'ın herkese açık katkı takvimini okuyup sade JSON'a çevirir.
// Vercel bunu /api/contributions adresinde çalıştırır; yerelde aynısını vite.config.js bağlar.
// Anahtar gerekmez. Sonuç Vercel'de bir saat önbellekte kalır.

const USER = 'EfeYok'

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1]

export function parseCalendar(html) {
  const counts = new Map()
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)/g)) {
    counts.set(id, Number(text.match(/^[\d,]+/)?.[0].replace(',', '') ?? 0))
  }
  return [...html.matchAll(/<td[^>]*\sdata-date="[^"]+"[^>]*>/g)]
    .map(([tag]) => ({
      date: attr(tag, 'data-date'),
      level: Number(attr(tag, 'data-level')),
      count: counts.get(attr(tag, 'id')) ?? 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  try {
    const page = await fetch(`https://github.com/users/${USER}/contributions`, {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      signal: AbortSignal.timeout(8000),
    })
    if (!page.ok) throw new Error(`GitHub ${page.status}`)
    const days = parseCalendar(await page.text())
    if (days.length < 300) throw new Error('Takvim okunamadı')
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    res.end(JSON.stringify({ total: days.reduce((sum, d) => sum + d.count, 0), days }))
  } catch (error) {
    console.error(error)
    res.statusCode = 502
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify({ error: 'unavailable' }))
  }
}
