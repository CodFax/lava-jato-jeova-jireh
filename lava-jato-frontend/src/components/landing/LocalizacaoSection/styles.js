import styled from 'styled-components'

export const Section = styled.section`
  padding: clamp(4rem, 10vw, 7rem) 0;
  background: ${({ theme }) => theme.colors.bg};
`

export const Grid = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  align-items: end;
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
`
