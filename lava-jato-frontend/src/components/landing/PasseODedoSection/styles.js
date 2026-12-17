import styled, { css, keyframes } from 'styled-components'
import Container from '../../Container'

const DESKTOP = ({ theme }) => `@media (min-width: ${theme.breakpoints.desktop})`

const surgir = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
`
// Entrada da abertura ao carregar a página (com "reduzir movimento", o GlobalStyles zera a duração).
const entrada = (atraso) => css`
  animation: ${surgir} 0.8s ${({ theme }) => theme.motion.easeOut} ${atraso}s both;
`

// Abertura em tela cheia: título, carro grande, medidor e, embaixo, preços e botões.
export const Section = styled.section`
  position: relative;
  min-height: 100svh;
  display: grid;
  align-content: center;
  padding: calc(${({ theme }) => theme.layout.headerHeight} + 1.5rem) 0 2.5rem;
  overflow: hidden;
  background:
    radial-gradient(55% 45% at 50% 62%, rgba(57, 255, 136, 0.12), transparent 70%),
    radial-gradient(40% 35% at 12% 8%, rgba(47, 140, 255, 0.1), transparent 70%),
    ${({ theme }) => theme.colors.bg};
`

export const Inner = styled(Container)`
  display: grid;
  gap: clamp(1rem, 2.6vh, 1.6rem);
  justify-items: center;
`

export const Head = styled.div`
  display: grid;
  gap: 0.7rem;
  justify-items: center;
  text-align: center;
  ${entrada(0)}
  h1 { font-size: clamp(2.6rem, min(9vw, 9vh), 5.2rem); }
  .descricao { color: ${({ theme }) => theme.colors.muted}; max-width: 52ch; font-size: clamp(1rem, 2.2vw, 1.15rem); }
`

// A foto limpa fica embaixo; o canvas com a sujeira fica por cima e é "apagado" pelo dedo.
// No celular o carro vai de ponta a ponta da tela, para ficar maior.
export const Palco = styled.div`
  position: relative;
  width: calc(100% + 40px);
  margin-inline: -20px;
  aspect-ratio: 1120 / 343;
  margin-top: 0.6rem;
  ${entrada(0.15)}
  ${DESKTOP} {
    width: min(100%, 1000px, calc((100svh - 440px) * 3.265));
    margin-inline: 0;
  }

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

  /* brilho e linha de neon no chão, embaixo do carro */
  &::before {
    content: '';
    position: absolute;
    left: 6%;
    right: 6%;
    bottom: -3%;
    height: 22%;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(57, 255, 136, 0.35), transparent);
    filter: blur(10px);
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
  gap: 0.8rem 1.4rem;
  min-height: 44px;
  ${entrada(0.25)}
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

export const Final = styled.p`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 800;
  text-transform: uppercase;
  font-size: clamp(1.4rem, 4vw, 2rem);
  color: ${({ theme }) => theme.colors.green};
  text-shadow: 0 0 24px rgba(57, 255, 136, 0.45);
  animation: ${surgir} 0.6s ${({ theme }) => theme.motion.easeOut} both;
`

export const Oferta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  ${entrada(0.35)}
`

export const Prices = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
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
    white-space: nowrap;
  }
  b { color: ${({ theme }) => theme.colors.green}; font-weight: 600; }
`

const pulsar = keyframes`
  0%, 100% { box-shadow: 0 8px 28px -8px rgba(57, 255, 136, 0.55); }
  50% { box-shadow: 0 0 0 10px rgba(57, 255, 136, 0.15), 0 10px 40px -6px rgba(57, 255, 136, 0.9); }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.7rem;
  /* depois de limpar o carro, o botão de agendar pulsa chamando a atenção */
  ${({ $destaque }) =>
    $destaque &&
    css`
      .agendar { animation: ${pulsar} 1.6s ease-in-out 3; }
    `}
`
