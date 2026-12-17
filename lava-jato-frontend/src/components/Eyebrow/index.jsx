import styled from 'styled-components'

// Rótulo pequeno acima dos títulos de seção.
const Eyebrow = styled.p`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.green};
`

export default Eyebrow
