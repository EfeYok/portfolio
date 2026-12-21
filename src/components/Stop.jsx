// Yol çizgisinin geçeceği görünmez nokta. Telefonda hepsi sol kenara hizalanır.
export default function Stop({ x, top, bottom }) {
  return <i className="stop" data-stop="" aria-hidden="true" style={{ '--x': x, top, bottom }} />
}
