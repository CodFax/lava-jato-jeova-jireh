import styled from 'styled-components'

export const Box = styled.div`
  width: min(420px, 100% - 32px);
  margin: 18vh auto 0;
  display: grid;
  gap: 1.1rem;
  h1 { font-size: 2.2rem; }
  h1 b { color: ${({ theme }) => theme.colors.green}; }
  p { color: ${({ theme }) => theme.colors.muted}; }
`
