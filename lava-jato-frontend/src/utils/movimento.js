// Preferência de acessibilidade do sistema: "reduzir movimento".
// Quem ativa isso vê o site já no estado final, sem animações de rolagem.
export const QUERY_MENOS_MOVIMENTO = '(prefers-reduced-motion: reduce)'

export function prefereMenosMovimento() {
  return typeof window !== 'undefined' && window.matchMedia(QUERY_MENOS_MOVIMENTO).matches
}
