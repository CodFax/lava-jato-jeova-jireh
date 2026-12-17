import styled, { keyframes } from 'styled-components'

const deslizar = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`

export const Box = styled.div`
  position: relative;
  height: clamp(60px, 9vw, 110px);
  overflow: hidden;
  margin-bottom: -1px;
  background: ${({ theme }) => theme.colors.bg};

  svg {
    display: block;
    width: 200%;
    height: 100%;
    animation: ${deslizar} 16s linear infinite;
  }
  svg.slow { position: absolute; animation-duration: 26s; opacity: 0.55; }
  .back { fill: ${({ theme }) => theme.colors.blue}; }
  .front { fill: ${({ theme }) => theme.colors.surface}; }
`
