import styled from 'styled-components'
import Container from '../../Container'

export const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  background: linear-gradient(to bottom, rgba(5, 7, 11, 0.92), rgba(5, 7, 11, 0.55));
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`

export const Row = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${({ theme }) => theme.layout.headerHeight};
  gap: 1rem;
`

export const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 800;
  font-size: 1.35rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;

  b { color: ${({ theme }) => theme.colors.green}; }
  @media (max-width: 420px) { font-size: 1.1rem; }
`

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.6rem;

  .link {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.muted};
    font-weight: 500;
    &:hover { color: ${({ theme }) => theme.colors.text}; }
  }
  .cta { min-height: 42px; font-size: 1rem; padding: 0 1.1rem; }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    .link { display: none; }
  }
`
