import styled from 'styled-components'

export const Page = styled.div`
  min-height: 100svh;
  padding-bottom: 4rem;
  background: ${({ theme }) => theme.colors.bg};
`

export const Wrap = styled.div`
  width: min(980px, 100% - 32px);
  margin-inline: auto;
`

export const Top = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.2rem 0;
  h1 { font-size: 1.8rem; }
  h1 b { color: ${({ theme }) => theme.colors.green}; }
`

export const Tabs = styled.div`
  display: flex;
  gap: 0.4rem;
  overflow-x: auto;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`

export const Tab = styled.button`
  padding: 0.9rem 1.1rem;
  white-space: nowrap;
  cursor: pointer;
  background: none;
  border: 0;
  border-bottom: 3px solid transparent;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.muted};

  &[aria-selected='true'] {
    color: ${({ theme }) => theme.colors.green};
    border-color: ${({ theme }) => theme.colors.green};
  }
`
