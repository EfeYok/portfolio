const BODY =
  'M1520 464H1215C880 464 597 640 597 975C597 1250 520 1400 327 1507H792C762 1491 741 1470 728 1443H537C720 1345 835 1190 890 1000C950 790 1100 620 1322 530C1170 665 1090 840 1070 1010C1050 1140 1040 1220 1004 1291C1025 1299 1042 1309 1059 1324C1110 1220 1120 1110 1135 1010C1165 790 1290 590 1520 464Z'

/* Logonun koyu zemin için negatifi. Yol çizgisi alttaki altın elipsten başlar. */
export default function Mark() {
  return (
    <svg className="mark-logo" viewBox="327 464 1193 1043" aria-hidden="true">
      <linearGradient id="mark-light" x1="0.75" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#9a9fa8" />
      </linearGradient>
      <path d={BODY} fill="url(#mark-light)" />
      <ellipse cx="1083" cy="569" rx="52" ry="61" fill="var(--bg)" />
      <ellipse data-stop="" cx="908" cy="1403" rx="162" ry="104" fill="var(--gold)" />
    </svg>
  )
}
