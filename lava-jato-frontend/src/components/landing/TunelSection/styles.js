import styled, { css, keyframes } from 'styled-components'
import Container from '../../Container'

// Celular deitado / telas muito baixas: sem cena presa, carro já limpo.
export const SHORT_QUERY = '(max-height: 560px)'
const SEM_CENA = `@media ${SHORT_QUERY}, (prefers-reduced-motion: reduce)`
const DESKTOP = ({ theme }) => `@media (min-width: ${theme.breakpoints.desktop})`

/*
 * Variáveis da cena (o GSAP muda durante a rolagem; sem JS ficam no estado final):
 *   --p            progresso geral, 0 → 1
 *   --x1 --x2 --x3 posição de cada arco sobre o carro: 0 = frente, 1 = traseira
 *                  (vão de -0.2 a 1.2 para o arco entrar e sair da tela inteiro)
 *   --g            reflexo que passa na lataria no fim, 0 → 1
 * O carro está virado para a esquerda; os arcos andam da frente (esq.) para trás (dir.).
 */
const pos = (n) => `clamp(0, var(--x${n}), 1)`
// Mostra só a faixa do carro entre o arco `atras` (já passou) e o arco `frente`.
const faixaEntre = (atras, frente) =>
  `inset(-4% calc((1 - ${pos(frente)}) * 100%) -4% ${atras ? `calc(${pos(atras)} * 100%)` : '0'})`

// Recorta a camada no formato do carro, usando a transparência da foto.
const noFormatoDoCarro = css`
  -webkit-mask: url(${({ $mascara }) => $mascara}) center / 100% 100% no-repeat;
  mask: url(${({ $mascara }) => $mascara}) center / 100% 100% no-repeat;
`

const corDaEstacao = ({ theme, $cor }) => theme.colors[$cor]

export const Wrap = styled.section`
  --p: 1;
  --x1: 1.2;
  --x2: 1.2;
  --x3: 1.2;
  --g: 1;
  position: relative;
  height: 340svh;
  ${SEM_CENA} { height: auto; }
`

export const Stage = styled.div`
  position: sticky;
  top: 0;
  height: 100svh;
  display: grid;
  align-content: center;
  padding: calc(${({ theme }) => theme.layout.headerHeight} + 0.8rem) 0 1.6rem;
  overflow: hidden;
  background:
    radial-gradient(60% 45% at 50% 58%, rgba(90, 216, 255, calc(0.16 * (1 - var(--p)))), transparent 70%),
    radial-gradient(60% 45% at 50% 58%, rgba(57, 255, 136, calc(0.16 * var(--p))), transparent 70%),
    radial-gradient(40% 35% at 10% 6%, rgba(47, 140, 255, 0.1), transparent 70%),
    ${({ theme }) => theme.colors.bg};
  ${SEM_CENA} { position: relative; height: auto; padding-top: 96px; }
`

// Cenário: letreiro gigante vazado e chão quadriculado que "anda" com a rolagem.
export const Fundo = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;

  .letreiro {
    position: absolute;
    top: 52%;
    left: 50%;
    white-space: nowrap;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    text-transform: uppercase;
    font-size: clamp(6rem, 24vw, 22rem);
    line-height: 1;
    color: transparent;
    -webkit-text-stroke: 1px rgba(255, 255, 255, 0.07);
    transform: translate(calc(-50% + (var(--p) - 0.5) * 30vw), -50%);
  }

  .chao {
    position: absolute;
    left: -50%;
    right: -50%;
    bottom: 0;
    height: 40%;
    background-image:
      repeating-linear-gradient(90deg, rgba(47, 140, 255, 0.2) 0 1px, transparent 1px 90px),
      linear-gradient(to top, rgba(47, 140, 255, 0.1), transparent);
    background-position: calc(var(--p) * 900px) 0, 0 0;
    transform: perspective(500px) rotateX(62deg);
    transform-origin: bottom;
    -webkit-mask-image: linear-gradient(to top, #000 10%, transparent 90%);
    mask-image: linear-gradient(to top, #000 10%, transparent 90%);
  }
`

// Celular: título → carro → etapas → texto e botões (o carro aparece já na 1ª tela).
// Desktop: título → texto e botões → carro grande → etapas.
export const Inner = styled(Container)`
  position: relative;
  z-index: 1;
  display: grid;
  gap: clamp(0.8rem, 2.4vh, 1.5rem);
`

export const Topo = styled.div`
  display: grid;
  gap: 0.6rem;
  justify-items: start;
`

export const Title = styled.h1`
  font-size: clamp(2.5rem, 11vw, 3.4rem);
  max-width: 12ch;
  ${DESKTOP} {
    font-size: clamp(2.6rem, min(5.4vw, 8vh), 4.5rem);
    max-width: none;
  }
`

// Troca "sujos." por "brilhando." quando o último arco passa da metade do carro.
export const WordSwap = styled.span`
  display: inline-grid;
  & > span { grid-area: 1 / 1; }
  .sujo { color: #a08a6a; opacity: clamp(0, calc((0.5 - var(--x3)) * 5), 1); }
  .limpo {
    color: ${({ theme }) => theme.colors.green};
    opacity: clamp(0, calc((var(--x3) - 0.5) * 5), 1);
    text-shadow: 0 0 28px rgba(57, 255, 136, 0.55);
  }
`

export const Base = styled.div`
  display: grid;
  gap: 0.9rem;
  .oferta { display: grid; gap: 0.9rem; justify-items: start; }

  ${DESKTOP} {
    order: 1;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 2rem;
    .oferta { display: flex; align-items: center; gap: 1rem; }
  }
`

export const Lead = styled.p`
  max-width: 46ch;
  color: ${({ theme }) => theme.colors.muted};
  font-size: clamp(1rem, 2.2vw, 1.15rem);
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
    white-space: nowrap;
  }
  b { color: ${({ theme }) => theme.colors.green}; font-weight: 600; }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
`

// Palco do carro. A largura também respeita a altura da tela, para caber tudo no desktop.
export const Scene = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1120 / 343;
  justify-self: center;
  margin-top: 1.2rem;
  ${DESKTOP} {
    order: 2;
    width: min(100%, calc((100svh - 380px) * 3.265));
    margin-top: 2rem;
  }

  /* brilho no chão, que muda de azul (água) para verde (limpo) */
  &::before {
    content: '';
    position: absolute;
    left: 4%;
    right: 4%;
    bottom: -2%;
    height: 24%;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      rgba(calc(90 - var(--p) * 33), calc(216 + var(--p) * 39), calc(255 - var(--p) * 119), 0.45),
      transparent
    );
    filter: blur(10px);
  }
  /* linha de neon do piso */
  &::after {
    content: '';
    position: absolute;
    left: -6%;
    right: -6%;
    bottom: 2%;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(57, 255, 136, calc(0.25 + var(--p) * 0.75)), transparent);
  }
`

const camada = css`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`

export const CarroImg = styled.img`
  ${camada}
  z-index: 1;
  &.limpo { clip-path: ${faixaEntre(null, 3)}; }
`

// Textura de gotas: ruído fino (feTurbulence) esticado na vertical, só os pontos mais fortes viram gota.
const TEXTURA_GOTAS = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>" +
    "<filter id='f'><feTurbulence type='fractalNoise' baseFrequency='0.06 0.22' numOctaves='2' stitchTiles='stitch'/>" +
    "<feColorMatrix values='0 0 0 0 0.85  0 0 0 0 0.95  0 0 0 0 1  7 0 0 0 -4.4'/></filter>" +
    "<rect width='100%' height='100%' filter='url(#f)'/></svg>",
)}")`

const escorrer = keyframes`
  from { background-position: 0 0, 0 0; }
  to { background-position: 0 160px, 0 0; }
`

// Estação 1: água escorrendo sobre a sujeira (gotas descendo + brilho azulado molhado).
export const Molhado = styled.div`
  ${camada}
  ${noFormatoDoCarro}
  z-index: 2;
  clip-path: ${faixaEntre(3, 1)};
  background:
    ${TEXTURA_GOTAS} 0 0 / 160px 160px,
    linear-gradient(180deg, rgba(90, 216, 255, 0.45), rgba(47, 140, 255, 0.28));
  mix-blend-mode: screen;
  animation: ${escorrer} 1.6s linear infinite;
`

const borbulhar = keyframes`
  from { background-position: 0 0, 7px 11px, 13px 5px, 0 0; }
  to { background-position: 6px -8px, 2px 15px, 16px 10px, 0 0; }
`

// Textura de espuma: ruído (feTurbulence) virado em manchas brancas. É uma imagem SVG
// embutida (data:), desenhada uma vez pelo navegador; nada é baixado de fora.
const TEXTURA_ESPUMA = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>" +
    "<filter id='f'><feTurbulence type='fractalNoise' baseFrequency='0.09' numOctaves='3' stitchTiles='stitch'/>" +
    "<feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.2 0 0 0 -1.05'/></filter>" +
    "<rect width='100%' height='100%' filter='url(#f)'/></svg>",
)}")`

// Estação 2: camada de espuma (manchas de espuma + algumas bolhas sobre um branco leitoso).
export const Espuma = styled.div`
  ${camada}
  ${noFormatoDoCarro}
  z-index: 3;
  clip-path: ${faixaEntre(3, 2)};
  background:
    ${TEXTURA_ESPUMA} 0 0 / 220px 220px,
    radial-gradient(circle, rgba(255, 255, 255, 0.9) 0 22%, rgba(255, 255, 255, 0) 58%) 7px 11px / 37px 31px,
    radial-gradient(circle, rgba(235, 243, 255, 0.85) 0 28%, rgba(235, 243, 255, 0) 64%) 13px 5px / 53px 47px,
    linear-gradient(rgba(244, 248, 255, 0.55), rgba(214, 228, 250, 0.7));
  animation: ${borbulhar} 2.4s ease-in-out infinite alternate;
`

// Fim: um reflexo de luz atravessa a lataria limpa.
export const Reflexo = styled.div`
  ${camada}
  ${noFormatoDoCarro}
  z-index: 4;
  overflow: hidden;
  mix-blend-mode: screen;
  &::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 35%;
    left: calc(var(--g) * 150% - 45%);
    background: linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  }
`

// Reflexo do carro no piso molhado (bem fraco).
export const ReflexoChao = styled.img`
  ${camada}
  top: 96%;
  z-index: 0;
  transform: scaleY(-1);
  opacity: calc(0.05 + var(--p) * 0.12);
  -webkit-mask-image: linear-gradient(to top, #000, transparent 45%);
  mask-image: linear-gradient(to top, #000, transparent 45%);
`

// Arco de luz do túnel (um por estação). --x vem do componente: var(--x1), var(--x2)...
export const Portal = styled.div`
  position: absolute;
  z-index: 5;
  top: -24%;
  bottom: -6%;
  left: calc(var(--x) * 100%);
  width: clamp(30px, 7%, 84px);
  transform: translateX(-50%);
  border: 3px solid ${corDaEstacao};
  border-bottom: 0;
  border-radius: 999px 999px 0 0;
  background: linear-gradient(to bottom, color-mix(in srgb, ${corDaEstacao} 22%, transparent), transparent 85%);
  box-shadow:
    0 0 18px 2px color-mix(in srgb, ${corDaEstacao} 55%, transparent),
    inset 0 0 16px 1px color-mix(in srgb, ${corDaEstacao} 45%, transparent);
  opacity: clamp(0, min((var(--x) + 0.2) * 6, (1.2 - var(--x)) * 6), 1);
  pointer-events: none;
`

export const ListaEstacoes = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.5rem, 2vw, 1.4rem);
  list-style: none;
  margin: 0.4rem 0 0;
  padding: 0;
  ${DESKTOP} { order: 3; margin-top: 0.8rem; }
`

export const Estacao = styled.li`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.15rem 0.6rem;
  align-items: baseline;
  /* acende quando o arco desta estação chega ao carro */
  opacity: calc(0.4 + 0.6 * clamp(0, (var(--k) + 0.2) * 5, 1));

  .numero {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    font-size: clamp(1rem, 2.4vw, 1.4rem);
    color: ${corDaEstacao};
  }
  .texto { display: grid; min-width: 0; }
  b {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    font-size: clamp(1rem, 2.4vw, 1.3rem);
  }
  small { color: ${({ theme }) => theme.colors.muted}; font-size: 0.85rem; line-height: 1.3; }
  @media (max-width: 420px) { small { display: none; } }

  /* barra que enche enquanto o arco atravessa o carro */
  .barra {
    grid-column: 1 / -1;
    height: 3px;
    margin-top: 0.4rem;
    border-radius: 3px;
    background: ${corDaEstacao};
    box-shadow: 0 0 10px ${corDaEstacao};
    transform-origin: left;
    transform: scaleX(clamp(0, var(--k), 1));
  }
`

export const Hint = styled.p`
  position: absolute;
  left: 50%;
  bottom: 12px;
  transform: translateX(-50%);
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.muted};
  opacity: clamp(0, calc(1 - var(--p) * 8), 1);
  pointer-events: none;
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) { display: none; }
`
