import { BRANDS } from '../brands.js'

/* Marka ikonu. `mono` verilirse çevresindeki yazının rengini alır. */
export default function Brand({ name, size = 22, mono = false }) {
  const { color, path } = BRANDS[name]
  return (
    <svg className="brand" viewBox="0 0 24 24" width={size} height={size} fill={mono ? 'currentColor' : color} aria-hidden="true">
      <path d={path} />
    </svg>
  )
}
