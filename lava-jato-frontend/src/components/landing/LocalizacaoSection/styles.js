import styled, { keyframes } from 'styled-components'

// Convenção: quando um estilo muda de direção visual, a versão anterior fica comentada
// logo acima com "antes (Neon Noturno)". Ver CLAUDE.md → "Código legado".

// antes (Neon Noturno):
// export const Section = styled.section`
//   padding: clamp(4rem, 10vw, 7rem) 0;
//   background: ${({ theme }) => theme.colors.bg};
// `
export const Section = styled.section`
  padding: clamp(4rem, 10vw, 7rem) 0;
  background: ${({ theme }) => theme.colors.bg};
  border-top: 1px solid ${({ theme }) => theme.colors.line};
`

// antes (Neon Noturno):
// export const Grid = styled.div`
//   display: grid;
//   gap: 2rem;
//   grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
//   align-items: end;
// `
export const Grid = styled.div`
  display: grid;
  gap: 2.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  align-items: center;
`

export const Block = styled.div`
  display: grid;
  gap: 1rem;
  justify-items: start;
  h2 { font-size: clamp(2.2rem, 6vw, 4rem); }
  address { font-style: normal; font-size: 1.3rem; }
  p { color: ${({ theme }) => theme.colors.muted}; }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 0.4rem;
`

const pulsar = keyframes`
  from { transform: translate(-50%, -50%) scale(0.6); opacity: 0.9; }
  to { transform: translate(-50%, -50%) scale(2.6); opacity: 0; }
`

export const Mapa = styled.div`
  position: relative;
  aspect-ratio: 400 / 260;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background:
    radial-gradient(45% 55% at 50% 50%, rgba(57, 255, 136, 0.1), transparent 70%),
    ${({ theme }) => theme.colors.surface};

  svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .ruas path { stroke: rgba(47, 140, 255, 0.45); stroke-width: 2; }
  .principal {
    stroke: ${({ theme }) => theme.colors.green};
    stroke-width: 4;
    filter: drop-shadow(0 0 6px rgba(57, 255, 136, 0.7));
  }
  text {
    fill: ${({ theme }) => theme.colors.muted};
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* pino no meio da rua principal, com onda pulsando */
  .pino {
    position: absolute;
    left: 50%;
    top: 51%;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.green};
    box-shadow: 0 0 18px ${({ theme }) => theme.colors.green};
    transform: translate(-50%, -50%);
  }
  .pino::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 2px solid ${({ theme }) => theme.colors.green};
    animation: ${pulsar} 1.8s ease-out infinite;
  }

  .etiqueta {
    position: absolute;
    left: 50%;
    top: calc(51% + 22px);
    transform: translateX(-50%);
    display: grid;
    justify-items: center;
    padding: 0.4rem 0.8rem;
    border-radius: 12px;
    background: rgba(5, 7, 11, 0.85);
    border: 1px solid ${({ theme }) => theme.colors.line};
    white-space: nowrap;
    font-size: 0.9rem;
  }
  .etiqueta small { color: ${({ theme }) => theme.colors.muted}; font-size: 0.72rem; }
`
