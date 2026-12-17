import styled from 'styled-components'

export const Section = styled.section`
  padding: clamp(4rem, 10vw, 7rem) 0 clamp(5rem, 11vw, 8rem);
  background: ${({ theme }) => theme.colors.bg};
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

export const Card = styled.article`
  display: grid;
  gap: 1rem;
  padding: 1.8rem;
  border-radius: 22px;
  background: linear-gradient(160deg, ${({ theme }) => theme.colors.surfaceAlt}, ${({ theme }) => theme.colors.surface});
  border: 1px solid ${({ theme }) => theme.colors.line};
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    border-color: rgba(57, 255, 136, 0.55);
    box-shadow: 0 0 40px -12px rgba(57, 255, 136, 0.4);
  }
  svg { width: 92px; height: 52px; color: ${({ theme }) => theme.colors.green}; }
  h3 { font-size: 1.9rem; }
  p { color: ${({ theme }) => theme.colors.muted}; }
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
