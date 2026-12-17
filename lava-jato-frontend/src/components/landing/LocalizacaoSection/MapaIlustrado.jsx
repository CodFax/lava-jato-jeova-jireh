import { NEGOCIO } from '../../../constants/negocio'
import { Mapa } from './styles'

/**
 * Mapa ILUSTRATIVO (não é a geografia real): ruas em neon e um pino no endereço.
 * Escolha de LGPD: um Google Maps embutido carregaria rastreadores antes de qualquer
 * consentimento. O botão "Abrir no Google Maps" leva ao mapa real, por escolha do visitante.
 */
export default function MapaIlustrado() {
  return (
    <Mapa>
      <svg viewBox="0 0 400 260" fill="none" aria-hidden="true" data-desenhar>
        <g className="ruas">
          <path pathLength="1" d="M-10 70 C 90 60, 160 95, 410 80" />
          <path pathLength="1" d="M-10 190 C 120 200, 250 170, 410 185" />
          <path pathLength="1" d="M90 -10 C 100 80, 80 170, 110 270" />
          <path pathLength="1" d="M300 -10 C 290 90, 320 180, 300 270" />
        </g>
        <path className="principal" pathLength="1" d="M-10 130 C 110 120, 260 145, 410 128" />
        <text x="24" y="120">Rua Ubá</text>
      </svg>
      <span className="pino" aria-hidden="true" />
      <p className="etiqueta">
        <b>{NEGOCIO.endereco}</b>
        <small>Mapa ilustrativo</small>
      </p>
    </Mapa>
  )
}
