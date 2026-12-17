import { FOTO_CARRO, SIZES_CARRO, srcSetCarro } from '../../../assets/images/carro'
import { ESTACOES_TUNEL } from '../../../constants/tunel'
import { Scene, CarroImg, Molhado, Espuma, Reflexo, ReflexoChao, Portal } from './styles'

/**
 * O carro dentro do túnel. Camadas, de baixo para cima:
 * foto suja → água → espuma → foto limpa → reflexo final → arcos de luz.
 * Cada camada só aparece no trecho do carro por onde o arco certo já passou.
 */
export default function CenaCarro() {
  const { largura, altura, sujo, sujo640, limpo, limpo640 } = FOTO_CARRO

  return (
    <Scene>
      <CarroImg
        src={sujo}
        srcSet={srcSetCarro(sujo, sujo640)}
        sizes={SIZES_CARRO}
        width={largura}
        height={altura}
        alt="Carro sedã preto coberto de barro, entrando no túnel de lavagem"
        fetchPriority="high"
      />
      <Molhado $mascara={limpo640} aria-hidden="true" />
      <Espuma $mascara={limpo640} aria-hidden="true" />
      <CarroImg
        className="limpo"
        src={limpo}
        srcSet={srcSetCarro(limpo, limpo640)}
        sizes={SIZES_CARRO}
        width={largura}
        height={altura}
        alt="O mesmo carro depois da lavagem, limpo e brilhando"
      />
      <Reflexo $mascara={limpo640} aria-hidden="true" />
      <ReflexoChao src={limpo640} width={largura} height={altura} alt="" aria-hidden="true" />

      {ESTACOES_TUNEL.map((estacao, i) => (
        <Portal key={estacao.id} $cor={estacao.cor} style={{ '--x': `var(--x${i + 1})` }} aria-hidden="true" />
      ))}
    </Scene>
  )
}
