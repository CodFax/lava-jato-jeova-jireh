import styled, { keyframes } from 'styled-components'

export const Section = styled.section`
  padding: clamp(3.5rem, 9vw, 6rem) 0 clamp(3rem, 8vw, 5rem);
  background:
    radial-gradient(50% 60% at 50% 60%, rgba(57, 255, 136, 0.07), transparent 70%),
    ${({ theme }) => theme.colors.bg};
  border-top: 1px solid ${({ theme }) => theme.colors.line};
`

export const Head = styled.div`
  display: grid;
  gap: 0.7rem;
  justify-items: center;
  text-align: center;
  margin-bottom: clamp(1.5rem, 4vw, 2.5rem);
  h2 { font-size: clamp(2.2rem, 6vw, 4rem); }
  p { color: ${({ theme }) => theme.colors.muted}; max-width: 46ch; }
`

// A foto limpa fica embaixo; o canvas com a sujeira fica por cima e é "apagado" pelo dedo.
export const Palco = styled.div`
  position: relative;
  width: min(100%, 960px);
  margin-inline: auto;
  aspect-ratio: 1120 / 343;

  img, canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  canvas {
    /* só aqui o toque não rola a página: fora do carro, rolar funciona normal */
    touch-action: none;
    cursor: grab;
    opacity: ${({ $terminou }) => ($terminou ? 0 : 1)};
    pointer-events: ${({ $terminou }) => ($terminou ? 'none' : 'auto')};
    transition: opacity 0.9s ${({ theme }) => theme.motion.easeOut};
  }
  &::after {
    content: '';
    position: absolute;
    left: -4%;
    right: -4%;
    bottom: 1%;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(57, 255, 136, 0.8), transparent);
  }
`

const deslizar = keyframes`
  0%, 10% { transform: translate(-50%, -50%) translateX(-120px); opacity: 0; }
  25% { opacity: 1; }
  75% { opacity: 1; }
  90%, 100% { transform: translate(-50%, -50%) translateX(120px); opacity: 0; }
`

// Dica animada de "arraste" até o primeiro toque.
export const DedoGuia = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.85);
  background: rgba(57, 255, 136, 0.2);
  box-shadow: 0 0 24px rgba(57, 255, 136, 0.6);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  pointer-events: none;
  transform: translate(-50%, -50%);
  animation: ${deslizar} 2.4s ${({ theme }) => theme.motion.easeOut} infinite;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`

export const Painel = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem 1.4rem;
  margin-top: 1.6rem;
`

export const Medidor = styled.p`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  min-width: 13rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.colors.textSoft};

  .trilho {
    flex: 1;
    height: 6px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.1);
    overflow: hidden;
  }
  .nivel {
    display: block;
    height: 100%;
    background: ${({ theme }) => theme.colors.green};
    box-shadow: 0 0 10px ${({ theme }) => theme.colors.green};
    transform-origin: left;
    transform: scaleX(var(--limpo));
    transition: transform ${({ theme }) => theme.motion.rapido} ease-out;
  }
`

const surgir = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
`

export const Final = styled.div`
  display: grid;
  justify-items: center;
  gap: 1rem;
  margin-top: 1.6rem;
  text-align: center;
  animation: ${surgir} 0.6s ${({ theme }) => theme.motion.easeOut} both;
  p {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    text-transform: uppercase;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    color: ${({ theme }) => theme.colors.green};
    text-shadow: 0 0 24px rgba(57, 255, 136, 0.45);
  }
`
