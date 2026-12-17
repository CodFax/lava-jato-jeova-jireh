// Desenhos em linha (neon). `data-desenhar` + `pathLength="1"` fazem o traço ser "desenhado"
// quando a ficha aparece na tela (ver hooks/useRevelarAoRolar.js).

// antes (Neon Noturno):
// export function IconeCarro() {
//   return (
//     <svg viewBox="0 0 92 52" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
//       <path d="M6 38V30q0-4 6-5l12-3q6-10 16-10h18q10 2 15 12l12 3q5 1 5 6v7H6z" />
//       <circle cx="24" cy="40" r="7" fill="#05070b" />
//       <circle cx="68" cy="40" r="7" fill="#05070b" />
//     </svg>
//   )
// }
export function IconeCarro() {
  return (
    <svg viewBox="0 0 92 52" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true" data-desenhar>
      <path pathLength="1" d="M6 38V30q0-4 6-5l12-3q6-10 16-10h18q10 2 15 12l12 3q5 1 5 6v7H6z" />
      <circle pathLength="1" cx="24" cy="40" r="7" fill="#05070b" />
      <circle pathLength="1" cx="68" cy="40" r="7" fill="#05070b" />
    </svg>
  )
}

// antes (Neon Noturno):
// export function IconeMoto() {
//   return (
//     <svg viewBox="0 0 92 52" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//       <circle cx="20" cy="38" r="10" />
//       <circle cx="72" cy="38" r="10" />
//       <path d="M20 38l14-18h18l8 18M34 20l-4-6h-8M52 20l8-8h10M44 28h14" />
//     </svg>
//   )
// }
export function IconeMoto() {
  return (
    <svg viewBox="0 0 92 52" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" data-desenhar>
      <circle pathLength="1" cx="20" cy="38" r="10" />
      <circle pathLength="1" cx="72" cy="38" r="10" />
      <path pathLength="1" d="M20 38l14-18h18l8 18M34 20l-4-6h-8M52 20l8-8h10M44 28h14" />
    </svg>
  )
}
