import styled from 'styled-components'

export const HourRow = styled.div`
  display: grid;
  gap: 0.6rem;
  align-items: center;
  grid-template-columns: 110px 1fr;
  padding: 0.7rem 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  .times {
    display: grid;
    gap: 0.5rem;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
    opacity: ${({ $ativo }) => ($ativo ? 1 : 0.4)};
  }

  @media (max-width: 560px) { grid-template-columns: 1fr; }
`
