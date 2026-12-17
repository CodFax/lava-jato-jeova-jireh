import styled from 'styled-components'

export const Page = styled.main`
  width: min(760px, 100% - 40px);
  margin: 0 auto;
  padding: 3rem 0 6rem;

  h1 { font-size: clamp(2.2rem, 6vw, 3.4rem); margin: 1.5rem 0 0.5rem; }
  h2 { font-size: 1.5rem; margin: 2.2rem 0 0.6rem; color: ${({ theme }) => theme.colors.green}; }
  p, li { color: ${({ theme }) => theme.colors.textSoft}; }
  p + p { margin-top: 0.8rem; }
  ul { padding-left: 1.2rem; display: grid; gap: 0.4rem; }
  .meta { color: ${({ theme }) => theme.colors.muted}; font-size: 0.95rem; }
  .back { color: ${({ theme }) => theme.colors.muted}; }
`
