import styled, { css } from 'styled-components'

const variantes = {
  primary: css`
    background: ${({ theme }) => theme.colors.green};
    color: ${({ theme }) => theme.colors.greenInk};
    box-shadow: 0 8px 28px -8px rgba(57, 255, 136, 0.55);
    &:hover:not(:disabled) {
      box-shadow: 0 0 0 6px rgba(57, 255, 136, 0.18), 0 10px 34px -8px rgba(57, 255, 136, 0.7);
    }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    border-color: rgba(255, 255, 255, 0.28);
    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.colors.blue};
      background: rgba(47, 140, 255, 0.1);
    }
  `,
  small: css`
    min-height: 40px;
    padding: 0 1rem;
    border-radius: 10px;
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 0.95rem;
    font-weight: 600;
    text-transform: none;
    letter-spacing: 0;
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.line};
    &:hover:not(:disabled) { border-color: ${({ theme }) => theme.colors.blue}; transform: none; }
  `,
  danger: css`
    min-height: 40px;
    padding: 0 1rem;
    border-radius: 10px;
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 0.95rem;
    font-weight: 600;
    text-transform: none;
    letter-spacing: 0;
    background: transparent;
    color: ${({ theme }) => theme.colors.danger};
    border-color: rgba(255, 107, 107, 0.6);
    &:hover:not(:disabled) { border-color: ${({ theme }) => theme.colors.danger}; transform: none; }
  `,
}

export const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 52px;
  padding: 0 1.6rem;
  border-radius: 999px;
  border: 2px solid transparent;
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 800;
  font-size: 1.15rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease;

  &:hover:not(:disabled) { transform: translateY(-2px); }
  &:disabled { opacity: 0.45; cursor: not-allowed; }

  ${({ $variant }) => variantes[$variant]}
`
