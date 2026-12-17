import styled, { css } from 'styled-components'

export const Section = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  padding: 1rem 0 clamp(4rem, 10vw, 7rem);
`

export const Head = styled.div`
  display: grid;
  gap: 0.7rem;
  margin-bottom: 2rem;
  h2 { font-size: clamp(2.2rem, 6vw, 4rem); }
  p { color: ${({ theme }) => theme.colors.muted}; max-width: 52ch; }
`

export const Panel = styled.div`
  display: grid;
  gap: 2rem;
  padding: clamp(1.2rem, 3vw, 2.2rem);
  border-radius: 24px;
  background: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.line};
`

export const Step = styled.fieldset`
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
  display: grid;
  gap: 0.9rem;

  legend {
    padding: 0;
    margin-bottom: 0.9rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    text-transform: uppercase;
    font-size: 1.35rem;
    letter-spacing: 0.04em;
  }
  legend span {
    display: inline-grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    margin-right: 0.6rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.green};
    color: ${({ theme }) => theme.colors.greenInk};
    font-size: 1.05rem;
  }
`

const opcao = css`
  min-height: 48px;
  border-radius: 14px;
  cursor: pointer;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid ${({ theme }) => theme.colors.line};
  transition: border-color 0.15s, background 0.15s, color 0.15s;

  &:hover:not(:disabled) { border-color: ${({ theme }) => theme.colors.blue}; }
  &[aria-pressed='true'] {
    border-color: ${({ theme }) => theme.colors.green};
    background: rgba(57, 255, 136, 0.12);
    color: ${({ theme }) => theme.colors.green};
  }
  &:disabled { cursor: not-allowed; }
  small { display: block; font-weight: 500; color: ${({ theme }) => theme.colors.muted}; }
`

export const Choices = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
`

export const ServiceOption = styled.button`
  ${opcao}
  padding: 0 1.2rem;
  font-weight: 600;
`

export const DayStrip = styled.div`
  display: flex;
  gap: 0.6rem;
  overflow-x: auto;
  padding: 0.3rem 0.2rem 0.8rem;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.colors.blue} transparent;
`

export const DayOption = styled.button`
  ${opcao}
  flex: none;
  scroll-snap-align: start;
  min-width: 84px;
  padding: 0.6rem 0.5rem;
  text-align: center;
  text-transform: capitalize;
  line-height: 1.25;
  &:disabled { opacity: 0.35; text-decoration: line-through; }
  small { font-size: 0.78rem; text-transform: none; }
`

export const TimeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 0.6rem;
`

export const TimeOption = styled.button`
  ${opcao}
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  &:disabled {
    opacity: 0.4;
    background: repeating-linear-gradient(135deg, transparent 0 6px, rgba(255, 255, 255, 0.05) 6px 12px);
  }
  small { font-size: 0.7rem; }
`

export const Fields = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
`

export const Field = styled.label`
  display: grid;
  gap: 0.4rem;
  font-weight: 600;

  input {
    min-height: 52px;
    padding: 0 1rem;
    border-radius: 14px;
    background: ${({ theme }) => theme.colors.surface};
    border: 1.5px solid ${({ theme }) => theme.colors.line};
    font-weight: 500;
    font-size: 1rem;
  }
  input:focus {
    border-color: ${({ theme }) => theme.colors.green};
    outline: none;
    box-shadow: 0 0 0 3px rgba(57, 255, 136, 0.25);
  }
`

// Campo-isca anti-robô: fora da tela para pessoas, visível para robôs.
export const Honeypot = styled.input`
  position: absolute;
  left: -9999px;
`

export const Consent = styled.label`
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.45;
  input {
    flex: none;
    width: 22px;
    height: 22px;
    margin-top: 0.1rem;
    accent-color: ${({ theme }) => theme.colors.green};
    cursor: pointer;
  }
  a { color: ${({ theme }) => theme.colors.text}; }
`

export const Message = styled.p`
  padding: 0.8rem 1rem;
  border-radius: 12px;
  font-weight: 500;
  background: ${({ $error }) => ($error ? 'rgba(255,107,107,.12)' : 'rgba(47,140,255,.12)')};
  border: 1px solid ${({ $error }) => ($error ? 'rgba(255,107,107,.5)' : 'rgba(47,140,255,.5)')};
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`

export const Done = styled.div`
  display: grid;
  gap: 1.2rem;
  justify-items: start;
  h3 { font-size: clamp(2rem, 5vw, 3rem); color: ${({ theme }) => theme.colors.green}; }
`

export const Summary = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.5rem 1.4rem;
  margin: 0;
  padding: 1.2rem 1.4rem;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  dt { color: ${({ theme }) => theme.colors.muted}; }
  dd { margin: 0; font-weight: 600; }
`
