import styled from 'styled-components'
import Container from '../../Container'

// Convenção: quando um estilo muda de direção visual, a versão anterior fica comentada
// logo acima com "antes (Neon Noturno)". Ver CLAUDE.md → "Código legado".

// antes (Neon Noturno):
// export const Footer = styled.footer`
//   padding: 2.2rem 0 7rem;
//   border-top: 1px solid ${({ theme }) => theme.colors.line};
//   color: ${({ theme }) => theme.colors.muted};
//   font-size: 0.95rem;
//   line-height: 1.7;
//   background: ${({ theme }) => theme.colors.bg};
//   b { color: ${({ theme }) => theme.colors.text}; }
// `
export const Footer = styled.footer`
  position: relative;
  padding: 0 0 7rem;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.95rem;
  line-height: 1.7;
  background: ${({ theme }) => theme.colors.bg};
  b { color: ${({ theme }) => theme.colors.text}; }

  /* linha de neon no topo, como o chão do carro da abertura */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.green}, transparent);
  }
`

// Nome gigante e vazado, fechando a página (decorativo).
export const Marca = styled.p`
  margin: 0 0 1.5rem;
  padding-top: 1.5rem;
  text-align: center;
  white-space: nowrap;
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 800;
  text-transform: uppercase;
  font-size: clamp(3.5rem, 17vw, 13rem);
  line-height: 0.9;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.12);
  b { color: transparent; -webkit-text-stroke: 1px rgba(57, 255, 136, 0.45); }
`

export const Grid = styled(Container)`
  display: grid;
  gap: 1.2rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
`
