import styled from 'styled-components'

// Convenção: quando um estilo muda de direção visual, a versão anterior fica comentada
// logo acima com "antes (Neon Noturno)". Ver CLAUDE.md → "Código legado".

// antes (Neon Noturno):
// export const Section = styled.section`
//   padding: clamp(4rem, 10vw, 7rem) 0 clamp(5rem, 11vw, 8rem);
//   background: ${({ theme }) => theme.colors.bg};
// `
export const Section = styled.section`
  position: relative;
  padding: clamp(4rem, 10vw, 7rem) 0 clamp(5rem, 11vw, 8rem);
  background:
    radial-gradient(45% 40% at 85% 20%, rgba(47, 140, 255, 0.08), transparent 70%),
    ${({ theme }) => theme.colors.bg};
`

export const Head = styled.div`
  display: grid;
  gap: 0.7rem;
  margin-bottom: 2.2rem;
  h2 { font-size: clamp(2.2rem, 6vw, 4rem); }
`

export const Grid = styled.div`
  display: grid;
  gap: 1.2rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
`

// antes (Neon Noturno):
// export const Card = styled.article`
//   display: grid;
//   gap: 1rem;
//   padding: 1.8rem;
//   border-radius: 22px;
//   background: linear-gradient(160deg, ${({ theme }) => theme.colors.surfaceAlt}, ${({ theme }) => theme.colors.surface});
//   border: 1px solid ${({ theme }) => theme.colors.line};
//   transition: border-color 0.25s ease, box-shadow 0.25s ease;
//
//   &:hover {
//     border-color: rgba(57, 255, 136, 0.55);
//     box-shadow: 0 0 40px -12px rgba(57, 255, 136, 0.4);
//   }
//   svg { width: 92px; height: 52px; color: ${({ theme }) => theme.colors.green}; }
//   h3 { font-size: 1.9rem; }
//   p { color: ${({ theme }) => theme.colors.muted}; }
// `
// Ficha do serviço: desenho em neon que se "desenha" ao aparecer, preço grande e botão.
export const Card = styled.article`
  position: relative;
  display: grid;
  gap: 1rem;
  padding: 1.8rem;
  border-radius: 22px;
  overflow: hidden;
  background: linear-gradient(160deg, ${({ theme }) => theme.colors.surfaceAlt}, ${({ theme }) => theme.colors.surface});
  border: 1px solid ${({ theme }) => theme.colors.line};
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ${({ theme }) => theme.motion.easeOut};

  /* faixa de luz que atravessa a ficha no hover (mesma ideia do arco do túnel) */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, transparent 35%, rgba(57, 255, 136, 0.1) 50%, transparent 65%);
    transform: translateX(-100%);
    transition: transform 0.8s ${({ theme }) => theme.motion.easeOut};
    pointer-events: none;
  }
  &:hover {
    border-color: rgba(57, 255, 136, 0.55);
    box-shadow: 0 0 40px -12px rgba(57, 255, 136, 0.4);
    transform: translateY(-4px);
  }
  &:hover::before { transform: translateX(100%); }

  h3 { font-size: 1.9rem; }
  p { color: ${({ theme }) => theme.colors.muted}; }
  @media (prefers-reduced-motion: reduce) { &:hover { transform: none; } }
`

// Área do desenho, com o "chão" de neon embaixo, como o carro do túnel.
export const Midia = styled.div`
  position: relative;
  display: grid;
  place-items: center start;
  height: 96px;
  svg {
    width: 150px;
    height: 85px;
    color: ${({ theme }) => theme.colors.green};
    filter: drop-shadow(0 0 8px rgba(57, 255, 136, 0.45));
  }
  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 170px;
    height: 2px;
    background: linear-gradient(90deg, rgba(57, 255, 136, 0.7), transparent);
  }
`

export const Price = styled.p`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 800;
  font-size: 3.4rem;
  line-height: 1;
  && { color: ${({ theme }) => theme.colors.text}; }
  small {
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.muted};
    font-weight: 600;
    letter-spacing: 0.06em;
    margin-left: 0.4rem;
  }
`

// Etiquetas curtas (duração e forma de atendimento).
export const Detalhes = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  li {
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    border: 1px solid rgba(90, 216, 255, 0.35);
    color: ${({ theme }) => theme.colors.water};
    font-size: 0.9rem;
    font-weight: 600;
  }
`
