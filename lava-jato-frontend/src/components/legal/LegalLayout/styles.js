import styled from 'styled-components'

// Convenção: quando um estilo muda de direção visual, a versão anterior fica comentada
// logo acima com "antes (Neon Noturno)". Ver CLAUDE.md → "Código legado".

// Faixa do topo com a marca e a linha de neon (mesma linguagem do site).
export const Topo = styled.header`
  position: relative;
  padding: 1.1rem max(20px, calc((100% - 760px) / 2));
  background: radial-gradient(60% 120% at 50% 0%, rgba(57, 255, 136, 0.08), transparent 70%);
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.green}, transparent);
  }
  .marca {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    font-size: 1.35rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-decoration: none;
  }
  .marca b { color: ${({ theme }) => theme.colors.green}; }
`

// antes (Neon Noturno):
// export const Page = styled.main`
//   width: min(760px, 100% - 40px);
//   margin: 0 auto;
//   padding: 3rem 0 6rem;
//
//   h1 { font-size: clamp(2.2rem, 6vw, 3.4rem); margin: 1.5rem 0 0.5rem; }
//   h2 { font-size: 1.5rem; margin: 2.2rem 0 0.6rem; color: ${({ theme }) => theme.colors.green}; }
//   p, li { color: ${({ theme }) => theme.colors.textSoft}; }
//   p + p { margin-top: 0.8rem; }
//   ul { padding-left: 1.2rem; display: grid; gap: 0.4rem; }
//   .meta { color: ${({ theme }) => theme.colors.muted}; font-size: 0.95rem; }
//   .back { color: ${({ theme }) => theme.colors.muted}; }
// `
export const Page = styled.main`
  width: min(760px, 100% - 40px);
  margin: 0 auto;
  padding: 2.5rem 0 6rem;

  h1 {
    font-size: clamp(2.4rem, 7vw, 4rem);
    margin: 1.5rem 0 0.5rem;
    text-shadow: 0 0 30px rgba(57, 255, 136, 0.15);
  }
  h2 {
    font-size: 1.5rem;
    margin: 2.6rem 0 0.7rem;
    padding-top: 1.2rem;
    border-top: 1px solid ${({ theme }) => theme.colors.line};
    color: ${({ theme }) => theme.colors.green};
  }
  p, li { color: ${({ theme }) => theme.colors.textSoft}; line-height: 1.7; }
  p + p { margin-top: 0.8rem; }
  ul { padding-left: 1.2rem; display: grid; gap: 0.4rem; }
  .meta { color: ${({ theme }) => theme.colors.muted}; font-size: 0.95rem; }
  .back {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: ${({ theme }) => theme.colors.muted};
    text-decoration: none;
    &:hover { color: ${({ theme }) => theme.colors.text}; }
  }
`
