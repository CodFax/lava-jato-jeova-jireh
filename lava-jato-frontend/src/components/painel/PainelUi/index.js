import styled from 'styled-components'

// Peças visuais compartilhadas pelas abas do painel.

export const Card = styled.section`
  display: grid;
  gap: 1rem;
  padding: 1.4rem;
  margin-bottom: 1.2rem;
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  h2 { font-size: 1.5rem; }
  .hint { color: ${({ theme }) => theme.colors.muted}; }
`

export const Row = styled.div`
  display: grid;
  gap: 0.8rem;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  align-items: end;
`

export const Label = styled.label`
  display: grid;
  gap: 0.3rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.muted};
`

export const Input = styled.input`
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0 0.8rem;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.bg};
  border: 1.5px solid ${({ theme }) => theme.colors.line};
  &:focus { border-color: ${({ theme }) => theme.colors.green}; outline: none; }
`

export const Check = styled.label`
  display: flex;
  gap: 0.6rem;
  align-items: center;
  font-weight: 600;
  cursor: pointer;
  input { width: 20px; height: 20px; accent-color: ${({ theme }) => theme.colors.green}; }
`

export const Notice = styled.p`
  padding: 0.8rem 1rem;
  border-radius: 12px;
  background: ${({ $error }) => ($error ? 'rgba(255,107,107,.12)' : 'rgba(57,255,136,.1)')};
  border: 1px solid ${({ $error }) => ($error ? 'rgba(255,107,107,.5)' : 'rgba(57,255,136,.4)')};
`

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.6rem;
`

export const Item = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.line};
  .when { font-weight: 700; font-variant-numeric: tabular-nums; }
  .muted { color: ${({ theme }) => theme.colors.muted}; }
  .actions { display: flex; gap: 0.5rem; flex-wrap: wrap; }
`

export const DayHeading = styled.h3`
  margin: 0.6rem 0 0.1rem;
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.green};
`
