// Fotos reais do carro do cliente (originais em docs/referencias/, fora do Git).
// As duas versões foram recortadas do fundo branco e alinhadas pixel a pixel:
// dá para sobrepor a limpa em cima da suja e revelar por partes.
import sujo from './carro-sujo.webp'
import sujo640 from './carro-sujo-640.webp'
import limpo from './carro-limpo.webp'
import limpo640 from './carro-limpo-640.webp'

export const FOTO_CARRO = {
  largura: 1120,
  altura: 343,
  sujo,
  sujo640,
  limpo,
  limpo640,
}

// srcset/sizes prontos para <img>: celular baixa a versão de 640 px.
export const srcSetCarro = (grande, pequena) => `${pequena} 640w, ${grande} 1120w`
export const SIZES_CARRO = '(max-width: 720px) 100vw, 1120px'
