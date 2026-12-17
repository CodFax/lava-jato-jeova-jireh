import styled from 'styled-components'

export const Fab = styled.a`
  position: fixed;
  z-index: 60;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${({ theme }) => theme.colors.whatsapp};
  color: #052e16;
  box-shadow: 0 10px 30px -6px rgba(37, 211, 102, 0.7);
  /* antes (Neon Noturno): transition: transform 0.15s ease; */
  transition: transform 0.15s ease, opacity 0.3s ease;
  &:hover { transform: scale(1.06); }

  /* some (deslizando para baixo) onde a página já mostra um botão de WhatsApp */
  ${({ $oculto }) =>
    $oculto &&
    `
    opacity: 0;
    transform: translateY(140%);
    pointer-events: none;
  `}
`
