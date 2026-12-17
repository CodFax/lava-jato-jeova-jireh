// antes (Neon Noturno): import styled, { css } from 'styled-components'
import styled, { css, keyframes } from 'styled-components'

// Convenção: quando um estilo muda de direção visual, a versão anterior fica comentada
// logo acima com "antes (Neon Noturno)". Ver CLAUDE.md → "Código legado".

// antes (Neon Noturno):
// export const Section = styled.section`
//   background: ${({ theme }) => theme.colors.surface};
//   padding: 1rem 0 clamp(4rem, 10vw, 7rem);
// `
export const Section = styled.section`
  background:
    radial-gradient(50% 40% at 50% 0%, rgba(57, 255, 136, 0.07), transparent 70%),
    ${({ theme }) => theme.colors.surface};
  padding: clamp(4rem, 10vw, 7rem) 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
`

export const Head = styled.div`
  display: grid;
  gap: 0.7rem;
  margin-bottom: 2rem;
  h2 { font-size: clamp(2.2rem, 6vw, 4rem); }
  p { color: ${({ theme }) => theme.colors.muted}; max-width: 52ch; }
`

// antes (Neon Noturno):
// export const Panel = styled.div`
//   display: grid;
//   gap: 2rem;
//   padding: clamp(1.2rem, 3vw, 2.2rem);
//   border-radius: 24px;
//   background: ${({ theme }) => theme.colors.bg};
//   border: 1px solid ${({ theme }) => theme.colors.line};
// `
// "Painel de controle" do túnel: quadriculado fino de fundo e borda com brilho verde no topo.
export const Panel = styled.div`
  position: relative;
  display: grid;
  gap: 2rem;
  padding: clamp(1.2rem, 3vw, 2.2rem);
  border-radius: 24px;
  background:
    linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px) 0 0 / 100% 28px,
    linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px) 0 0 / 28px 100%,
    ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: 0 30px 80px -40px rgba(57, 255, 136, 0.25);

  &::before {
    content: '';
    position: absolute;
    top: -1px;
    left: 10%;
    right: 10%;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.green}, transparent);
    box-shadow: 0 0 14px ${({ theme }) => theme.colors.green};
  }
`

// Barra de etapas no topo do formulário (ver Progresso.jsx).
export const Etapas = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: grid;
    gap: 0.45rem;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.muted};
    transition: color ${({ theme }) => theme.motion.medio};
  }
  .trilho {
    height: 4px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    position: relative;
    overflow: hidden;
  }
  .trilho::after {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({ theme }) => theme.colors.green};
    box-shadow: 0 0 10px ${({ theme }) => theme.colors.green};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform ${({ theme }) => theme.motion.medio} ${({ theme }) => theme.motion.easeOut};
  }
  li[data-feita='true'] { color: ${({ theme }) => theme.colors.text}; }
  li[data-feita='true'] .trilho::after { transform: scaleX(1); }
  li[aria-current='step'] { color: ${({ theme }) => theme.colors.green}; }
  li[aria-current='step'] .trilho::after { transform: scaleX(0.35); }
`

export const Step = styled.fieldset`
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
  display: grid;
  gap: 0.9rem;

  legend {
    padding: 0;
    margin-bottom: 0.9rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    text-transform: uppercase;
    font-size: 1.35rem;
    letter-spacing: 0.04em;
  }
  legend span {
    display: inline-grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    margin-right: 0.6rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.green};
    color: ${({ theme }) => theme.colors.greenInk};
    font-size: 1.05rem;
  }
`

const opcao = css`
  min-height: 48px;
  border-radius: 14px;
  cursor: pointer;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.colors.line};
  transition: border-color 0.15s, background 0.15s, color 0.15s;

  &:hover:not(:disabled) { border-color: ${({ theme }) => theme.colors.blue}; }
  &[aria-pressed='true'] {
    border-color: ${({ theme }) => theme.colors.green};
    background: rgba(57, 255, 136, 0.12);
    color: ${({ theme }) => theme.colors.green};
  }
  &:disabled { cursor: not-allowed; }
  small { display: block; font-weight: 500; color: ${({ theme }) => theme.colors.muted}; }
`

export const Choices = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
`

export const ServiceOption = styled.button`
  ${opcao}
  padding: 0 1.2rem;
  font-weight: 600;
`

export const DayStrip = styled.div`
  display: flex;
  gap: 0.6rem;
  overflow-x: auto;
  padding: 0.3rem 0.2rem 0.8rem;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.colors.blue} transparent;
  /* esmaece a borda direita: sinal de que há mais dias para o lado */
  -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent);
  mask-image: linear-gradient(90deg, #000 85%, transparent);
`

export const DicaDeslizar = styled.p`
  margin-top: -0.4rem;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.muted};
  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) { display: none; }
`

export const DayOption = styled.button`
  ${opcao}
  flex: none;
  scroll-snap-align: start;
  min-width: 84px;
  padding: 0.6rem 0.5rem;
  text-align: center;
  /* antes: text-transform: capitalize; (virava "Sex, 18 De Dez.") */
  &::first-letter { text-transform: uppercase; }
  line-height: 1.25;
  &:disabled { opacity: 0.35; text-decoration: line-through; }
  small { font-size: 0.78rem; text-transform: none; }
`

export const TimeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 0.6rem;
`

export const TimeOption = styled.button`
  ${opcao}
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  &:disabled {
    opacity: 0.4;
    background: repeating-linear-gradient(135deg, transparent 0 6px, rgba(255, 255, 255, 0.05) 6px 12px);
  }
  small { font-size: 0.7rem; }
`

export const Fields = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
`

export const Field = styled.label`
  display: grid;
  gap: 0.4rem;
  font-weight: 600;

  input {
    min-height: 52px;
    padding: 0 1rem;
    border-radius: 14px;
    background: ${({ theme }) => theme.colors.surface};
    border: 1.5px solid ${({ theme }) => theme.colors.line};
    font-weight: 500;
    font-size: 1rem;
  }
  input:focus {
    border-color: ${({ theme }) => theme.colors.green};
    outline: none;
    box-shadow: 0 0 0 3px rgba(57, 255, 136, 0.25);
  }
`

// Campo-isca anti-robô: fora da tela para pessoas, visível para robôs.
export const Honeypot = styled.input`
  position: absolute;
  left: -9999px;
`

export const Consent = styled.label`
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.45;
  input {
    flex: none;
    width: 22px;
    height: 22px;
    margin-top: 0.1rem;
    accent-color: ${({ theme }) => theme.colors.green};
    cursor: pointer;
  }
  a { color: ${({ theme }) => theme.colors.text}; }
`

export const Message = styled.p`
  padding: 0.8rem 1rem;
  border-radius: 12px;
  font-weight: 500;
  background: ${({ $error }) => ($error ? 'rgba(255,107,107,.12)' : 'rgba(47,140,255,.12)')};
  border: 1px solid ${({ $error }) => ($error ? 'rgba(255,107,107,.5)' : 'rgba(47,140,255,.5)')};
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`

export const Done = styled.div`
  display: grid;
  gap: 1.2rem;
  justify-items: start;
  h3 { font-size: clamp(2rem, 5vw, 3rem); color: ${({ theme }) => theme.colors.green}; }
`

const desenharTraco = keyframes`
  to { stroke-dashoffset: 0; }
`

// Check em neon "desenhado" quando o horário é reservado.
export const CheckAnimado = styled.svg`
  width: 72px;
  height: 72px;
  color: ${({ theme }) => theme.colors.green};
  filter: drop-shadow(0 0 12px rgba(57, 255, 136, 0.6));
  circle, path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: ${desenharTraco} 0.7s ${({ theme }) => theme.motion.easeOut} forwards;
  }
  path { animation-delay: 0.45s; }
  @media (prefers-reduced-motion: reduce) {
    circle, path { stroke-dashoffset: 0; animation: none; }
  }
`

export const Summary = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.5rem 1.4rem;
  margin: 0;
  padding: 1.2rem 1.4rem;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  dt { color: ${({ theme }) => theme.colors.muted}; }
  dd { margin: 0; font-weight: 600; }
`
