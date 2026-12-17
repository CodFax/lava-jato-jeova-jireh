import styled from 'styled-components'

// Largura máxima do conteúdo, com respiro lateral no celular.
const Container = styled.div`
  width: min(${({ theme }) => theme.layout.maxWidth}, 100% - 40px);
  margin-inline: auto;
`

export default Container
