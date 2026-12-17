// LEGADO — direção "Neon Noturno" (até 17/12/2026).
// Não é mais usado na Landing: foi substituído na direção "Túnel de Lavagem" (ver docs/direcao-criativa.md).
// Mantido de propósito, sem alterações, para consulta ou para voltar atrás. Não apagar sem combinar com o responsável.

import styled from 'styled-components'
import Container from '../../Container'

// Telas muito baixas (celular deitado): sem cena presa, carro já limpo.
export const SHORT_QUERY = '(max-height: 560px)'
const SHORT = `@media ${SHORT_QUERY}`

// --p vai de 0 (sujo) a 1 (limpo). Sem JS ou com movimento reduzido, fica em 1.
export const Wrap = styled.section`
  --p: 1;
  position: relative;
  height: 220svh;
  ${SHORT} { height: auto; }
`

export const Stage = styled.div`
  position: sticky;
  top: 0;
  height: 100svh;
  display: grid;
  align-content: center;
  padding: 76px 0 2.5rem;
  overflow: hidden;
  background:
    radial-gradient(55% 55% at 72% 58%, rgba(47, 140, 255, calc(0.12 + var(--p) * 0.22)), transparent 70%),
    radial-gradient(45% 40% at 15% 10%, rgba(57, 255, 136, calc(0.03 + var(--p) * 0.09)), transparent 70%),
    ${({ theme }) => theme.colors.bg};
  ${SHORT} { position: relative; height: auto; padding-top: 96px; }
`

export const Inner = styled(Container)`
  display: grid;
  gap: clamp(1.2rem, 4vh, 2.5rem);
  align-items: center;
  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  }
`

export const Copy = styled.div`
  display: grid;
  gap: clamp(0.7rem, 2vh, 1.1rem);
  justify-items: start;
`

export const Title = styled.h1`
  font-size: clamp(2.5rem, min(7.4vw, 9.5vh), 5.6rem);
  max-width: 14ch;
`

// Troca "sujo." por "limpo." conforme o carro é lavado.
export const WordSwap = styled.span`
  display: inline-grid;
  & > span { grid-area: 1 / 1; }
  .dirty { color: #a08a6a; opacity: clamp(0, calc((0.6 - var(--p)) * 5), 1); }
  .clean {
    color: ${({ theme }) => theme.colors.green};
    opacity: clamp(0, calc((var(--p) - 0.4) * 5), 1);
    text-shadow: 0 0 28px rgba(57, 255, 136, 0.55);
  }
`

export const Lead = styled.p`
  max-width: 46ch;
  color: ${({ theme }) => theme.colors.muted};
  font-size: clamp(1rem, 2.2vw, 1.2rem);
`

export const Prices = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  list-style: none;
  margin: 0;
  padding: 0;
  li {
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: 999px;
    padding: 0.35rem 0.95rem;
    background: rgba(255, 255, 255, 0.04);
    font-weight: 600;
  }
  b { color: ${({ theme }) => theme.colors.green}; font-weight: 600; }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 0.4rem;
`

// Duas fotos do MESMO carro, alinhadas pixel a pixel. A limpa é revelada por clip-path.
export const Scene = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 856 / 283;
  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    max-width: 640px;
    justify-self: center;
  }

  /* chão neon + brilho para destacar o carro preto no fundo escuro */
  &::before {
    content: '';
    position: absolute;
    left: 4%; right: 4%; bottom: 1%;
    height: 22%;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(47, 140, 255, calc(0.25 + var(--p) * 0.35)), transparent);
    filter: blur(10px);
  }
  &::after {
    content: '';
    position: absolute;
    left: 0; right: 0; bottom: 2.5%;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(57, 255, 136, calc(0.2 + var(--p) * 0.8)), transparent);
  }

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    filter: drop-shadow(0 0 1px rgba(255, 255, 255, 0.25));
  }
  .clean { clip-path: inset(0 calc((1 - var(--p)) * 100%) 0 0); }
`

export const Sweep = styled.div`
  position: absolute;
  z-index: 2;
  top: -6%;
  bottom: -2%;
  width: 4px;
  border-radius: 4px;
  left: calc(var(--p) * 100%);
  transform: translateX(-50%);
  background: linear-gradient(to bottom, transparent, ${({ theme }) => theme.colors.green} 20%, #fff 50%, ${({ theme }) => theme.colors.green} 80%, transparent);
  box-shadow: 0 0 22px 6px rgba(57, 255, 136, 0.55), 0 0 60px 18px rgba(47, 140, 255, 0.35);
  opacity: min(calc(var(--p) * 30), calc((1 - var(--p)) * 30), 1);
  pointer-events: none;
`

export const Hint = styled.p`
  position: absolute;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.muted};
  opacity: clamp(0, calc(1 - var(--p) * 6), 1);
  pointer-events: none;
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) { display: none; }
`
