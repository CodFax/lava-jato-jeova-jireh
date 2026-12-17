import styled from 'styled-components'
import Container from '../../Container'

export const Footer = styled.footer`
  padding: 2.2rem 0 7rem;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.95rem;
  line-height: 1.7;
  background: ${({ theme }) => theme.colors.bg};
  b { color: ${({ theme }) => theme.colors.text}; }
`

export const Grid = styled(Container)`
  display: grid;
  gap: 1.2rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
`
