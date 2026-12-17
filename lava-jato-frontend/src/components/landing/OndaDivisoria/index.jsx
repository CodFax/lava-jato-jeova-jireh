// LEGADO — direção "Neon Noturno" (até 17/12/2026).
// Não é mais usado na Landing: foi substituído na direção "Túnel de Lavagem" (ver docs/direcao-criativa.md).
// Mantido de propósito, sem alterações, para consulta ou para voltar atrás. Não apagar sem combinar com o responsável.

import { Box } from './styles'

const ONDA = 'M0 60 C 150 10 300 110 450 60 S 750 10 900 60 S 1050 100 1200 60 L1200 120 L0 120 Z'

// O "toque de água": onda suave na transição para o agendamento.
export default function OndaDivisoria() {
  return (
    <Box aria-hidden="true">
      <svg className="slow" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d={ONDA} className="back" />
      </svg>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d={ONDA} className="front" />
      </svg>
    </Box>
  )
}
